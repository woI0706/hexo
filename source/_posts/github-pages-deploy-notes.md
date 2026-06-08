---
title: GitHub Pages 部署笔记
date: 2026-06-04 16:45:00
updated: 2026-06-08 10:40:00
categories:
  - 前端
tags:
  - Deploy
  - Git
  - GitHub Pages
cover: /img/cover-teal.png
top_img: /img/cover-teal.png
description: 项目站部署时，root 路径和 gh-pages 分支是最容易遗漏的两件事。
---

GitHub Pages 的项目站地址通常是 `https://username.github.io/repo/`。这意味着 Hexo 的 `root` 不能保持默认 `/`，否则 CSS、脚本、图片都可能从错误路径加载。

本站使用 `hexo-deployer-git` 把生成后的 `public` 内容推送到 `gh-pages` 分支。源代码留在 `main` 分支，生成物留在部署分支，两者职责清楚。

如果页面部署后短时间 404，可以先等待 Pages 构建完成，再检查仓库 Settings 里的 Pages 来源是否指向 `gh-pages` 分支。
