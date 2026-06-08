---
title: 让导航栏拥有玻璃质感
date: 2026-06-02 20:10:00
updated: 2026-06-08 10:40:00
categories:
  - 前端
tags:
  - CSS
  - UI
  - Glassmorphism
cover: /img/cover-coral.png
top_img: /img/cover-coral.png
description: 通过透明背景、模糊和细边框，让顶部导航更接近 AnZhiYu demo 的轻盈气质。
---

玻璃质感的核心不是把透明度调低，而是同时控制背景、边框、阴影和模糊。导航栏需要在图片背景和正文区域上都保持可读。

本站的自定义样式使用 `backdrop-filter` 增强层次，同时保留主题原有的布局和交互。这样既能贴近 demo，又不会破坏主题升级时的结构。

移动端上，导航会更紧凑，重点是避免按钮、标题和菜单互相挤压。
