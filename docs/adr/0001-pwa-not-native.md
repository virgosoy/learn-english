# ADR-0001: 用 PWA 而非原生 iOS App

- 状态：已采纳
- 日期：2026-11-28

## 背景

给 6 岁零基础孩子做英语启蒙，自用。运行在 iOS 16.1.1，开发机是 Windows 10，要求不额外花钱。

## 决策

做成 **PWA**（网页应用 + Safari「添加到主屏幕」），免费托管在 GitHub Pages。

## 理由

- 原生 iOS App 需要 Mac + Xcode 编译；装到真机上要么 Apple 开发者账号（$99/年），要么免费签名 7 天失效，还需要折腾 AltStore。
- PWA 免费、无需 Mac，iOS 16 支持「添加到主屏幕」全屏运行 + Service Worker 离线。
- 自用场景对 App Store 分发无需求。

## 后果

- 无 iOS 原生推送等系统级能力（可接受）。
- TTS 只能「朗读」不能「唱歌」，真正带旋律的儿歌需外部资源（B站/YouTube）补足。
