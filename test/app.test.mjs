import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const APP_SRC = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8');

function freshEl() {
  return {
    textContent: '', innerHTML: '', value: '', selected: false, disabled: false, src: '',
    style: {},
    classList: { add() {}, remove() {}, contains() { return false; } },
    children: [],
    appendChild(c) { this.children.push(c); },
    addEventListener() {},
    set onclick(fn) { this._onclick = fn; },
    get onclick() { return this._onclick; },
    play() {}, select() {},
  };
}

// 在模拟浏览器环境里执行 app.js（用 vm 隔离，不污染全局）
function loadApp() {
  const elements = new Map();
  const getEl = (id) => { if (!elements.has(id)) elements.set(id, freshEl()); return elements.get(id); };
  let initCb = null;
  const document = {
    readyState: 'loading',
    body: freshEl(),
    getElementById: getEl,
    createElement: () => freshEl(),
    querySelectorAll: () => [],
    addEventListener: (evt, cb) => { if (evt === 'DOMContentLoaded') initCb = cb; },
  };
  const speechSynthesis = { getVoices: () => [], cancel() {}, speak() {}, onvoiceschanged: null };
  const sandbox = {
    document,
    window: { speechSynthesis },
    speechSynthesis,
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: {},
    SpeechSynthesisUtterance: function SpeechSynthesisUtterance() {},
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    console,
  };
  const ctx = vm.createContext(sandbox);
  let threw = null;
  try { vm.runInContext(APP_SRC, ctx); } catch (e) { threw = e; }
  return { threw, init: initCb, getEl };
}

test('app.js 顶层加载不抛错（回归：$ 暂时性死区）', () => {
  const { threw } = loadApp();
  assert.equal(threw, null, threw ? threw.stack : '');
});

test('init 后渲染出 6 个主题 chips（事件绑定没中断）', () => {
  const { init, getEl } = loadApp();
  assert.ok(init, '应注册 DOMContentLoaded 处理器');
  init();
  assert.equal(getEl('learnThemes').children.length, 6);
});
