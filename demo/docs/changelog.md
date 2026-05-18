---
title: 变更日志
---

<b-back-top></b-back-top>

# CHANGELOG

<div class="change-log">
  <h2 id="0.8.3" class="version">0.8.3</h2>
  <div class="date">2026-05-18</div>
  <div class="type">Update</div>
  <p class="log-item"><i>🛠️</i>修复包发布后的子路径导出配置，支持按需引入 <code>dist/styles</code> 与组件样式资源</p>
  <p class="log-item"><i>🛠️</i>修复样式构建时字体文件复制被文本编码污染的问题，避免 <code>iconfont</code> 字体解码失败</p>
</div>
<div class="change-log">
  <h2 id="0.8.2" class="version">0.8.2</h2>
  <div class="date">2026-05-17</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>重构 Split 分割面板组件，升级为 <code>b-split</code> + <code>b-split-panel</code> 复合用法，支持多面板、垂直布局、折叠、面板尺寸约束与延迟更新</p>
  <div class="type">Update</div>
  <p class="log-item"><i>🛠️</i>优化 Split 拖拽交互、尺寸同步、折叠恢复和事件回调行为</p>
  <p class="log-item"><i>🛠️</i>补充 Split 组件测试覆盖，验证拖拽、折叠、禁用拖拽和延迟更新场景</p>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>更新 Split 组件中英文文档与示例，新增基础用法、垂直布局、折叠、面板大小、延迟更新、禁用拖拽和多面板示例</p>
</div>
<div class="change-log">
  <h2 id="0.8.1" class="version">0.8.1</h2>
  <div class="date">2026-05-16</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>新增树形表格，支持默认展开、受控展开、同级排序以及固定列/固定高度场景</p>
  <p class="log-item"><i>🍀</i>滚动组件新增 <code>max-height</code>、手动滚动方法和 <code>end-reached</code> 边界触达事件</p>
  <div class="type">Update</div>
  <p class="log-item"><i>🛠️</i>优化表格固定表头、固定列同步滚动和滚动占位处理</p>
  <p class="log-item"><i>🛠️</i>优化表格 tooltip 展示、空状态表现和相关样式</p>
  <p class="log-item"><i>🛠️</i>优化滚动条样式、滚动体验与示例展示</p>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>更新表格与滚动组件中英文文档</p>
</div>
<div class="change-log">
  <h2 id="0.8.0" class="version">0.8.0</h2>
  <div class="date">2026-05-13</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>新增国际化方案</p>
  <p class="log-item"><i>🍀</i>新增黑色模式</p>
  <div class="type">Update</div>
  <p class="log-item"><i>🛠️</i>优化 TypeScript 校验</p>
  <p class="log-item"><i>🛠️</i>优化部分组件实现</p>
  <p class="log-item"><i>🛠️</i>更新组件样式</p>
  <p class="log-item"><i>🛠️</i>更新文档样式</p>
  <p class="log-item"><i>🛠️</i>更新依赖包</p>
</div>
<div class="change-log">
  <h2 id="0.7.1" class="version">0.7.1</h2>
  <div class="date">2025-09-01</div>
  <div class="type">update</div>
  <p class="log-item"><i>🛠️</i>更新修复，优化样式，生成多透明度样式变量</p>
</div>
<div class="change-log">
  <h2 id="0.6.5" class="version">0.6.5</h2>
  <div class="date">2025-05-28</div>
  <div class="type">Fixed</div>
  <p class="log-item"><i>🛠️</i>修复下拉多选时，控件标签点击没有弹出popper的问题</p>
</div>
<div class="change-log">
  <h2 id="0.6.3" class="version">0.6.3</h2>
  <div class="date">2024-12-19</div>
  <div class="type">Fixed</div>
  <p class="log-item"><i>🛠️</i>修复日期控件的清空显示选项问题</p>
  <p class="log-item"><i>🍀</i>扩展表格单选时highlight-row-cancel 取消单选支持</p>
  <p class="log-item"><i>🍀</i>扩展date-picker控件，支持value-format值格式设置，支持直接绑定日期格式字符串</p>
</div>
<div class="change-log">
  <h2 id="0.6.2" class="version">0.6.2</h2>
  <div class="date">2024-09-04</div>
  <div class="type">Fixed</div>
  <p class="log-item"><i>🛠️</i>修复loadingbar的文档和样式错误</p>
</div>
<div class="change-log">
  <h2 id="0.6.1" class="version">0.6.1</h2>
  <div class="date">2024-08-04</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🛠️</i>修复radio因浏览器无障碍导致的控制台报错（不影响功能）</p>
</div>
<div class="change-log">
  <h2 id="0.6.0" class="version">0.6.0</h2>
  <div class="date">2024-07-30</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>扩展通用右键菜单</p>
  <p class="log-item"><i>🛠️</i>修复弹层传参属性问题</p>
  <p class="log-item"><i>🛠️</i>修复按钮图标样式动画错位问题</p>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>修改文档，更新文档</p>
</div>
<div class="change-log">
  <h2 id="0.5.1" class="version">0.5.1</h2>
  <div class="date">2024-07-29</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>扩展弹窗组件，新增居中对齐模式</p>
  <p class="log-item"><i>🍀</i>新增表格编辑属性</p>
  <p class="log-item"><i>🍀</i>移除内置样式引用模式</p>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>修改文档，更新文档</p>
</div>
<div class="change-log">
  <h2 id="0.5.0" class="version">0.5.0</h2>
  <div class="date">2024-07-02</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>新增image、image-preview 图片预览组件</p>
  <p class="log-item"><i>🍀</i>新增trend标记组件</p>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>修改文档，更新文档</p>
</div>
<div class="change-log">
  <h2 id="0.4.0" class="version">0.4.0</h2>
  <div class="date">2024-05-7</div>
  <div class="type">Doc</div>
  <p class="log-item"><i>📖</i>修改文档，增加生态下拉连接</p>
  <div class="type">Fix</div>
  <p class="log-item"><i>🛠️</i>修复layout组件自动引入icon组件的问题</p>
</div>
<div class="change-log">
  <h2 id="0.3.2" class="version">0.3.2</h2>
  <div class="date">2024-03-11</div>
  <div class="type">Style</div>
  <p class="log-item"><i>🛠️</i>暂时移除黑色模式的样式</p>
</div>
<div class="change-log">
  <h2 id="0.3.1" class="version">0.3.1</h2>
  <div class="date">2023-12-05</div>
  <div class="type">Style</div>
  <p class="log-item"><i>🛠️</i>修改button组件的默认显示样式</p>
</div>
<div class="change-log">
  <h2 id="0.3.0" class="version">0.3.0</h2>
  <div class="date">2023-11-24</div>
  <div class="type">Fix</div>
  <p class="log-item"><i>🛠️</i>修复展开收起组件样式</p>
</div>
<div class="change-log">
  <h2 id="0.2.0" class="version">0.2.0</h2>
  <div class="date">2023-11-08</div>
  <div class="type">Fix</div>
  <p class="log-item"><i>🛠️</i>修改部分样式属性设置</p>
  <div class="type">Docs</div>
  <p class="log-item"><i>📖</i>编辑文档</p>
</div>
<div class="change-log">
  <h2 id="0.1.0" class="version">0.1.0</h2>
  <div class="date">2023-11-08</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>新增alert、back-top、count-to、badge、loading、affix组件</p>
  <p class="log-item"><i>🍀</i>新增progress、circle、loading-bar骨架屏组件</p>
  <p class="log-item"><i>🍀</i>新增drawer、popover、notice、modal、message-box、日历、时间线等组件</p>
  <p class="log-item"><i>🍀</i>新增轮播、面包屑、锚点、菜单等导航组件</p>
  <p class="log-item"><i>🍀</i>新增所有表单相关组件</p>
  <p class="log-item"><i>🍀</i>新增树结构、表格等显示数据组件</p>
  <p class="log-item"><i>🍀</i>新增间距组件space</p>
  <p class="log-item"><i>🍀</i>完成所有组件迁移，发布默认第一版本用于纠错</p>
  <div class="type">Fix</div>
  <p class="log-item"><i>🛠️</i>修改部分配置</p>
  <div class="type">Docs</div>
  <p class="log-item"><i>📖</i>完成文档</p>
</div>
<div class="change-log">
  <h2 id="0.0.4" class="version">0.0.4</h2>
  <div class="date">2023-10-08</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>🍀</i>新增全局配置组件</p>
  <p class="log-item"><i>🍀</i>新增滚动组件</p>
  <p class="log-item"><i>🍀</i>新增布局layout组件</p>
  <p class="log-item"><i>🍀</i>新增卡片组件card</p>
  <p class="log-item"><i>🍀</i>新增单选组件radio</p>
  <p class="log-item"><i>🍀</i>新增分割面板组件split</p>
  <p class="log-item"><i>🍀</i>新增间距组件space</p>
  <p class="log-item"><i>🍀</i>新增栅格布局组件grid</p>
  <p class="log-item"><i>🍀</i>新增下拉菜单组件dropdown</p>
  <p class="log-item"><i>🍀</i>新增标签组件tag</p>
  <p class="log-item"><i>🍀</i>新增消息组件message</p>
  <div class="type">Fix</div>
  <p class="log-item"><i>🛠️</i>修改部分配置</p>
  <div class="type">Docs</div>
  <p class="log-item"><i>📖</i>文档库完成优化，修改整体文档样式</p>
  <p class="log-item"><i>📖</i>完成文档日志部分的样式优化</p>
  <p class="log-item"><i>📖</i>新增组件迁移进度统计文档</p>
</div>
<div class="change-log">
  <h2 id="0.0.3" class="version">0.0.3</h2>
  <div class="date">2023-8-23</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>📖</i>完成基础文档搭建</p>
  <p class="log-item"><i>🍀</i>完成组件文档编写，完成button、icon、tooltip、collapse组件以及文档</p>
</div>
<div class="change-log">
  <h2 id="0.0.2" class="version">0.0.2</h2>
  <div class="date">2023-8-22</div>
  <div class="type">Feats</div>
  <p class="log-item"><i>📖</i>完成组建文档初始化</p>
  <p class="log-item"><i>🍀</i>完成编译环境</p>
  <p class="log-item"><i>🍀</i>新增按钮组件</p>
</div>
<div class="change-log">
  <h2 id="0.0.1" class="version">0.0.1</h2>
  <div class="date">2023-8-21</div>
  <div class="type">Feats</div>
  <p class="log-item">初始化工程</p>
  <p class="log-item">初始化文档</p>
</div>

<style scoped>
  .vp-doc {
    .change-log {
      margin-top: 24px;
      border-bottom: 1px solid #eee;
    }
    .version {
      display: inline-block;
      vertical-align: middle;
      padding: 0 16px;
      font-size: 22px;
      font-weight: 500;
      border: 1px solid #1890ff;
      border-radius: 5px;
      border-top: none;
      border-bottom: none;
    }
    .date {
      display: inline-block;
      vertical-align: middle;
      margin: 0 15px;
      background: #f2f4f5;
      padding: 0.1em 0.4em;
      border-radius: 3px;
      font-size: 0.9em;
      border: 1px solid #eee;
    }
    .type {
      margin-top: 16px;
      font-weight: 500;
      font-size: 18px;
    }
    .log-item {
      position: relative;
      padding-left: 30px;
      &::before {
        content: '';
        position: absolute;
        left: 14px;
        top: 8px;
        width: 0;
        height: 0;
        transform: rotateZ(90deg);
        border-left: 4px solid transparent;
        border-right: 4px solid transparent;
        border-bottom: 6px solid #5e6d82;
      }
      > i {
        margin-right: 6px;
      }
    }
  }
</style>
