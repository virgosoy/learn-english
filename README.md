# 英语启蒙 · ABC Kids（自用 PWA）

给 6 岁零基础孩子用的英语启蒙网页应用。免费托管在 GitHub Pages，iPhone 上「添加到主屏幕」后像原生 App 一样全屏运行。

**启蒙方法见 [`docs/启蒙方法论.md`](docs/启蒙方法论.md)**（听 → 说 → 拼读 → 认读）。

## 功能

- 👀 **看和听**：主题闪卡（动物/颜色/数字/身体/食物/家人），大图 + 点一下发音 + 一句情境句
- 🔍 **找一找**：TPR 听指令找图游戏，答对奖励星星
- 🎤 **跟着说**：听 → 录音 → 回放对比
- 🤖 **AI 爸妈助手**：DeepSeek 生成情境句 / 亲子对话 / 睡前小故事 / 互动提问

## 部署到 GitHub Pages（免费）

1. 在 GitHub 新建一个仓库（公开或私有均可），例如 `learn-english`
2. 把本项目所有文件推上去：

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/<你的用户名>/learn-english.git
git push -u origin main
```

3. 仓库 → **Settings → Pages** → Source 选 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存。
4. 等 1 分钟左右，访问 `https://<你的用户名>.github.io/learn-english/` 即可。

## 装到 iPhone（iOS 16.1.1）

1. 用 Safari 打开上面的网址（不能用微信/浏览器内置页面）
2. 点底部中间的 **分享按钮** → **添加到主屏幕** → 右上角「添加」
3. 主屏幕会出现「英语启蒙」图标，点开就是全屏，离线也能用

## 填入 DeepSeek Key

1. 打开 App → 右上角 **⚙️**
2. 填入你的 DeepSeek API Key（`sk-...`），点「完成」
3. 切到 **AI助手** 标签页即可生成内容

> 注意：Key 只保存在**这台手机**的浏览器本地，直连 `api.deepseek.com`（已确认支持 CORS）。因为是自用、且是私有仓库，问题不大；如果想更稳妥，可在 DeepSeek 后台限制该 key 的额度。

## 本地预览

```bash
# 起一个静态服务器（因为要用 Service Worker / 录音，需要 https 或 localhost）
python -m http.server 8000
# 打开 http://localhost:8000
```

## 测试

```bash
node --test test/app.test.mjs
```

用 Node 内置测试跑冒烟测试：在模拟浏览器环境里加载 `app.js`，断言「顶层不抛错 + init 渲染出 6 个主题」。注意 `node --check` 只查语法、查不出「加载时运行时错误」（如变量声明顺序导致的暂时性死区），要靠它兜底。

## 目录

```
index.html        主页面
style.css         样式
app.js            逻辑 + 词库数据
manifest.json     PWA 清单
sw.js             Service Worker（离线缓存）
icons/            应用图标
docs/启蒙方法论.md  启蒙方法论记录
```
