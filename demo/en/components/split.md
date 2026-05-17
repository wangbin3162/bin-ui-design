---
title: Split
---

<b-back-top></b-back-top>

# Split

Split divides a container into multiple resizable areas and supports horizontal, vertical, collapsible, and lazy update layouts.

## Basic Usage

When `size` is not specified, the remaining space is automatically distributed across unspecified panels.

<preview path="./demo/Split/Basic.vue"></preview>

## Vertical Layout

Use `layout="vertical"` to switch to a top-bottom layout.

<preview path="./demo/Split/Vertical.vue"></preview>

## Collapsible Panels

Set `collapsible` on a panel to quickly collapse or restore it from the split bar buttons.

<preview path="./demo/Split/Collapsible.vue"></preview>

## Panel Size

`size` accepts numbers, `px`, or percentages. You can also read the current size with `v-model:size`.

<preview path="./demo/Split/Size.vue"></preview>

## Lazy Update

When `lazy` is enabled, only the drag bar moves during dragging. Panel sizes are committed after the drag ends.

<preview path="./demo/Split/Lazy.vue"></preview>

## Disable Dragging

If either adjacent panel sets `resizable="false"`, the related split bar becomes non-draggable.

<preview path="./demo/Split/Disabled.vue"></preview>

## Multiple Panels

Split supports layouts with more than two panels.

<preview path="./demo/Split/Multiple.vue"></preview>

## Split Props

| Parameter | Description | Type | Options | Default |
| --------- | ----------- | ---- | ------- | ------- |
| layout | Panel layout direction | String | `'horizontal' \| 'vertical'` | horizontal |
| lazy | Whether to enable lazy updates | Boolean | — | false |

## Split Events

| Event | Description | Return Value |
| ----- | ----------- | ------------ |
| resize-start | Triggered when dragging starts | `(index: number, sizes: number[])` |
| resize | Triggered while dragging | `(index: number, sizes: number[])` |
| resize-end | Triggered when dragging ends | `(index: number, sizes: number[])` |
| collapse | Triggered when a collapse button is clicked | `(index: number, type: 'start' \| 'end', sizes: number[])` |

## SplitPanel Props

| Parameter | Description | Type | Default |
| --------- | ----------- | ---- | ------- |
| size | Panel size, supports numbers, `px`, or percentages | String / Number | — |
| min | Minimum panel size, supports numbers, `px`, or percentages | String / Number | — |
| max | Maximum panel size, supports numbers, `px`, or percentages | String / Number | — |
| resizable | Whether the panel can be resized | Boolean | true |
| collapsible | Whether collapse controls are enabled. Supports boolean or directional object | Boolean / `{ start?: boolean; end?: boolean }` | false |

## SplitPanel Events

| Event | Description | Return Value |
| ----- | ----------- | ------------ |
| update:size | Triggered when panel size changes | `(size: string \| number)` |

## SplitPanel Slots

| Name | Description |
| ---- | ----------- |
| default | Default panel content |
| start-collapsible | Custom start-side collapse trigger |
| end-collapsible | Custom end-side collapse trigger |
