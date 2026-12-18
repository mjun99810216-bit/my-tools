# 记账本（云端版）

手机电脑数据同步的记账工具，登录后记账、分类统计、按月统计、搜索。

## 怎么运行
双击 index.html，或访问 GitHub Pages 网址。用 Supabase 账号登录。

## 技术结构
- index.html 页面结构
- style.css 样式
- app.js 逻辑，连接 Supabase
- calc.js 纯计算函数，calc.test.js 是它的测试
- 数据存在 Supabase 的 expenses 表，RLS 保证每人只能看自己的

## 测试
终端运行 node calc.test.js

## 待办
- 编辑已记账目
- 按分类筛选