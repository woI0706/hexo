---
title: 从零搭建安知鱼主题博客
date: 2026-06-01 09:20:00
updated: 2026-06-08 10:40:00
categories:
  - 前端
tags:
  - Hexo
  - AnZhiYu
  - GitHub Pages
cover: /img/hero.png
top_img: /img/hero.png
description: 用 Hexo、AnZhiYu 和 GitHub Pages 搭起一个明亮的个人站点。
---

这篇文章记录本站从空目录开始搭建的过程：初始化 Hexo、安装 AnZhiYu 主题、配置页面数据，再生成静态页面并部署到 GitHub Pages。

AnZhiYu 的优势在于它已经提供了完整的首页、侧边栏、友情链接和关于页体验。真正需要认真处理的是配置拆分，把主题配置放在 `_config.anzhiyu.yml`，把站点配置放在根 `_config.yml`。

最后一步是把 `url` 和 `root` 设置为 GitHub Pages 项目站路径，这样所有资源都会从 `/hexo/` 下正确加载。
