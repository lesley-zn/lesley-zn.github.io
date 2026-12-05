# lesley-zn.github.io

朱宁的作品集站点。纯静态多页，无构建步骤，直接由 GitHub Pages 从 `main` 分支根目录发布。

线上地址：https://lesley-zn.github.io/

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页 |
| `projects.html` | 全部项目索引 |
| `about-me.html` | 个人介绍 |
| `train.html` | 火车智能装车及数字孪生系统 |
| `carrier.html` | 承运商 APP |
| `robot.html` | 机器人智能管控平台 |
| `energy.html` | 重卡充换电网络运营平台 |
| `agriculture.html` | 数字农业管理平台 |

案例页共用一套版式基座（`robot-case.css`），各项目按需追加自己的样式文件
（`train-case.css` / `carrier-page.css` / `energy-page.css` / `agriculture-case.css`）。

## 目录约定

- `assets/<项目>/` 存放该项目的界面图与封面，统一为 webp。
- 少量通用资源（图标、字体替身）仍引用正式站 `personal-portfolio` 的绝对地址。

## 本地预览

```bash
python -m http.server 8899
# 打开 http://127.0.0.1:8899/index.html
```

## 发布

推送到 `main` 即触发 Pages 构建，无需额外配置。

```bash
git push origin main
```
