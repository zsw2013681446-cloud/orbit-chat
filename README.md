# Orbit Chat · 蓝移

![蓝移启动动画预览](preview.jpg)

冷蓝行星、细环与日出前的山脊。背景由 Canvas 本地绘制，无外部字体或图片请求。独立社区作品，与 OpenAI 无隶属关系。

## Windows 启动动画

在 GitHub 选择 Code → Download ZIP，完整解压后双击 **Start ChatGPT.cmd**。它调用本地 Launch.ps1 和 Orbit.jpg，播放约 2.35 秒的开场，再打开开始菜单中名为 ChatGPT 的 OpenAI.Codex 或 OpenAI.ChatGPT 应用。找不到匹配项时会打开 https://chatgpt.com/ 。按 Esc 跳过。关闭 Windows 动画时直接启动。可以给该文件创建桌面快捷方式。

原有快捷方式及客户端文件保持原样。若系统限制脚本运行，请遵守设备策略，使用 index.html 预览。PowerShell 预览命令为 `powershell.exe -NoProfile -STA -File .\Launch.ps1 -Preview`。

## 桌面深色配色

若客户端的「设置 → 外观 → 深色主题」有导入选项，复制 Blueshift.txt 全文导入。该配色只调整界面颜色。若没有导入入口，可手动选择深色模式与蓝色强调色。

## 网页聊天背景

Edge 打开 edge://extensions 或 Chrome 打开 chrome://extensions，打开开发人员模式，选择「加载解压缩的扩展」，选中包含 manifest.json 的文件夹。刷新 ChatGPT 网页，推荐配合深色模式。移除扩展后刷新即可恢复。

扩展仅在 https://chatgpt.com/ 下运行，对页面有访问权限。源码仅定位 main 容器并绘制背景，不读取消息正文、不上传数据、不使用远程依赖。网页布局变动可能影响显示。

## 预览和导出

双击 index.html 可重播启动动画或下载无文字 PNG。导出尺寸取决于窗口大小和屏幕缩放。Orbit.jpg 为 1600 × 900 壁纸。启动进度条仅用于动画，不代表应用加载进度。