# D-REPORT / DOUBLE EXPOSURE — V1.0

手机优先的静态互动同人网页。所有人物档案、聊天、行程、邮件和证据内容均为虚构创作，不代表现实人物或现实事件。

## 文件
- `index.html`：页面结构
- `style.css`：视觉样式与手机适配
- `app.js`：窗口、证据、设备模拟器、时间线、报告和本地进度

## 本地预览
直接打开 `index.html` 即可。建议使用现代浏览器。

## GitHub Pages
1. 在 GitHub 新建一个 Public repository，例如 `d-report-double-exposure`。
2. 上传这三个文件到仓库根目录（不要把它们放进额外子文件夹）。
3. 打开仓库 Settings → Pages。
4. 在 Build and deployment 中选择 Deploy from a branch。
5. Branch 选择 `main`，目录选择 `/ (root)`，保存。
6. 等待 GitHub Pages 部署完成，打开显示的网址。

## 后续替换图片/视频
第一版的媒体位置是 CSS 占位区域。后续可以在仓库新增 `assets` 文件夹，再把照片/视频放进去，并修改 `app.js` 中对应的占位内容。
