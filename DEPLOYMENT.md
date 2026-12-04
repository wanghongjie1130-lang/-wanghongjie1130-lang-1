# 发布

学校网址仍由现有 SFTP 流程发布。GitHub Actions 的 **Deploy school website** 从所选分支打包静态站，需要学校发布流程使用的一次性 SFTP 凭据。流程会把现有站点目录同步为本次发布内容，包括移除旧站文件。

GitHub Pages 使用 **Deploy public preview** 工作流。GitHub Pages 和学校空间均使用同一套静态页面。所有页面采用相对路径，可部署在站点根目录或仓库子路径。
