---
title: 分割面板 Split
---

<b-back-top></b-back-top>

# 分割面板 Split

分割面板用于将容器划分为多个可拖拽调整大小的区域，支持水平、垂直、折叠与延迟更新等布局场景。

## 基础用法

不传 `size` 时，剩余空间会在未指定大小的面板之间自动分配。

<preview path="./demo/Split/Basic.vue"></preview>

## 垂直布局

通过 `layout="vertical"` 切换为上下布局。

<preview path="./demo/Split/Vertical.vue"></preview>

## 折叠面板

为面板设置 `collapsible` 后，可通过分隔条两侧的折叠按钮快速收起或恢复区域。

<preview path="./demo/Split/Collapsible.vue"></preview>

## 面板大小

`size` 支持数字、`px` 或百分比，也可以通过 `v-model:size` 获取当前面板大小。

<preview path="./demo/Split/Size.vue"></preview>

## 延迟更新

开启 `lazy` 后，拖拽过程中只移动分隔条，面板尺寸会在拖拽结束后统一提交。

<preview path="./demo/Split/Lazy.vue"></preview>

## 禁用拖拽

当相邻任一面板设置 `resizable="false"` 时，该分隔条将不可拖拽。

<preview path="./demo/Split/Disabled.vue"></preview>

## 多面板

分割面板支持两个以上的区域组合使用。

<preview path="./demo/Split/Multiple.vue"></preview>

## Split Props

| 参数   | 说明         | 类型                              | 可选值                     | 默认值     |
| ------ | ------------ | --------------------------------- | -------------------------- | ---------- |
| layout | 面板布局方向 | String                            | `'horizontal' \| 'vertical'` | horizontal |
| lazy   | 是否启用延迟更新 | Boolean                        | —                          | false      |

## Split Events

| 事件名       | 说明                     | 返回值                                         |
| ------------ | ------------------------ | ---------------------------------------------- |
| resize-start | 开始拖拽分隔条时触发     | `(index: number, sizes: number[])`             |
| resize       | 拖拽过程中触发           | `(index: number, sizes: number[])`             |
| resize-end   | 结束拖拽分隔条时触发     | `(index: number, sizes: number[])`             |
| collapse     | 点击折叠按钮时触发       | `(index: number, type: 'start' \| 'end', sizes: number[])` |

## SplitPanel Props

| 参数         | 说明                               | 类型                                       | 默认值 |
| ------------ | ---------------------------------- | ------------------------------------------ | ------ |
| size         | 面板大小，支持数字、`px`、百分比   | String / Number                            | —      |
| min          | 面板最小尺寸，支持数字、`px`、百分比 | String / Number                          | —      |
| max          | 面板最大尺寸，支持数字、`px`、百分比 | String / Number                          | —      |
| resizable    | 当前面板是否允许拖拽调整           | Boolean                                    | true   |
| collapsible  | 是否显示折叠能力，可传布尔值或方向对象 | Boolean / `{ start?: boolean; end?: boolean }` | false  |

## SplitPanel Events

| 事件名      | 说明               | 返回值                 |
| ----------- | ------------------ | ---------------------- |
| update:size | 面板大小变化时触发 | `(size: string \| number)` |

## SplitPanel Slots

| 名称              | 说明                   |
| ----------------- | ---------------------- |
| default           | 面板默认内容           |
| start-collapsible | 起始侧折叠按钮内容     |
| end-collapsible   | 结束侧折叠按钮内容     |
