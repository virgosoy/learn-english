# ADR-0002: 前端直连 DeepSeek API，不建代理

- 状态：已采纳
- 日期：2026-11-28

## 背景

AI 功能（AI 爸妈助手）用 DeepSeek，key 由用户自备。

## 决策

前端直接 `fetch('https://api.deepseek.com/chat/completions')`，key 存在用户手机浏览器 `localStorage`。

## 理由

- 实测 OPTIONS 预检返回 `access-control-allow-origin`（echo 请求 origin），支持 CORS，无需代理。
- 自用 + 私有部署，key 只存在用户自己的设备，风险可控。
- 免去额外代理/服务端成本，符合「不额外花钱」约束。

## 后果

- key 暴露于用户自己的客户端（自用可接受）。
- 仓库公开时必须确保 key 不进代码——已实现为「设置页输入 + localStorage」，未写入仓库。
