# 每日站点维护 · 执行记录

## 2026-12-12
- 校验 data/content.json、data/posts.json：均为合法 JSON；posts 数组为 0 条。
- 本地 HTML 链接、sitemap.xml 对应文件：全部存在，无断链。执行时 sitemap 为 16 条；期间有并行任务扩充到 22 条，复查仍无缺失。
- noindex：仅 admin.html 有，属后台页正常配置，且未进 sitemap，判定非残留。
- 线上 7 个地址（首页、campaign、factions、fixes、blog、admin、sitemap.xml）均返回 200。
- 官方消息核查：Steam 官方新闻接口与新闻页显示最近官方公告为 2026-12-10 的 Patch 1，过去 24 小时无可核实新公告/补丁。未新增文章，posts.json 未改动。
- 重要：任务执行期间（15:09-15:10）检测到另一进程并发写入本站（新增 6 个攻略页、改写 content.json/index.html/guides.html/sitemap.xml）。这些改动非本任务产生，未执行 git add/commit/push，保留原状交由对应任务处理。本次维护零改动、无空提交。
- 经验：后续执行时先记录 git status 基线，结束前复查；若出现非本任务的并发改动，不代为提交。
