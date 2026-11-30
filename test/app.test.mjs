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
    getContext: () => ({ clearRect() {}, fillText() {}, strokeText() {}, fill() {}, beginPath() {}, arc() {}, stroke() {} }),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 300, height: 300 }),
  };
}

// 在模拟浏览器环境里执行 app.js（用 vm 隔离，不污染全局）
function loadApp() {
  const elements = new Map();
  const storage = {};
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
    localStorage: { getItem: k => (k in storage ? storage[k] : null), setItem: (k, v) => { storage[k] = String(v); }, removeItem: k => { delete storage[k]; } },
    navigator: {},
    SpeechSynthesisUtterance: function SpeechSynthesisUtterance() {},
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    console,
  };
  const ctx = vm.createContext(sandbox);
  let threw = null;
  try { vm.runInContext(APP_SRC, ctx); } catch (e) { threw = e; }
  return { threw, init: initCb, getEl, window: sandbox.window };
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

test('LETTERS 有 26 项且字段完整、不重复', () => {
  const { window } = loadApp();
  const L = window.__APP__ && window.__APP__.LETTERS;
  assert.ok(L, '应暴露 window.__APP__.LETTERS');
  assert.equal(L.length, 26, '应有 26 个字母');
  assert.equal(new Set(L.map(x => x.u)).size, 26, '大写不重复');
  assert.equal(new Set(L.map(x => x.l)).size, 26, '小写不重复');
  for (const x of L) {
    assert.equal(x.l, x.u.toLowerCase(), `${x.u} 的小写应对应`);
    assert.ok(x.word && x.emoji && x.sound, `${x.u} 应有 word/emoji/sound`);
  }
});

test('init 后字母卡片渲染第一个字母 A / a / apple', () => {
  const { init, getEl } = loadApp();
  init();
  assert.equal(getEl('letterU').textContent, 'A');
  assert.equal(getEl('letterL').textContent, 'a');
  assert.equal(getEl('letterWord').textContent, 'apple');
});

test('字母找一找：开始后显示 4 个选项', () => {
  const { init, getEl } = loadApp();
  init();
  const startBtn = getEl('letterFindStart');
  assert.ok(startBtn.onclick, 'letterFindStart 应绑定 onclick');
  startBtn.onclick();
  assert.equal(getEl('letterGrid').children.length, 4);
});

test('描红按钮已绑定且可切换显示', () => {
  const { init, getEl } = loadApp();
  init();
  const btn = getEl('letterTraceBtn');
  assert.ok(btn.onclick, 'letterTraceBtn 应绑定 onclick');
  btn.onclick();
  assert.equal(getEl('letterTraceBox').style.display, 'block');
});

test('首次加载显示引导，点「开始吧」后隐藏', () => {
  const { init, getEl } = loadApp();
  init();
  assert.equal(getEl('onboardingModal').style.display, 'flex');
  getEl('onboardingDone').onclick();
  assert.equal(getEl('onboardingModal').style.display, 'none');
});

test('提示条：默认显示看和听的提示', () => {
  const { init, getEl } = loadApp();
  init();
  assert.ok(getEl('hintText').textContent.length > 0, '默认 tab 应有提示文案');
});
