<template>
  <div
    ref="panelRef"
    class="bin-split-panel"
    :style="{ flexBasis: `${panelSize}px` }"
    v-bind="$attrs"
  >
    <slot></slot>
  </div>
  <SplitBar
    v-if="showBar"
    :index="index"
    :layout="layout"
    :lazy="lazy"
    :resizable="isResizable"
    :start-collapsible="startCollapsible"
    :end-collapsible="endCollapsible"
    @move-start="onMoveStart"
    @moving="onMoving"
    @move-end="onMoveEnd"
    @collapse="onCollapse"
  >
    <template #start-collapsible>
      <slot name="start-collapsible"></slot>
    </template>
    <template #end-collapsible>
      <slot name="end-collapsible"></slot>
    </template>
  </SplitBar>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  inject,
  nextTick,
  onBeforeUnmount,
  reactive,
  ref,
  watch
} from 'vue'
import SplitBar from './SplitBar.vue'
import { splitContextKey, splitPanelEmits } from './types'
import { canShowCollapse, getPixelSize, getPercentSize, isPercentSize, isPixelSize, normalizeCollapsible } from './utils'

import type { SplitPanelProps, SplitPanelState } from './types'

defineOptions({
  name: 'BSplitPanel'
})

const props = withDefaults(defineProps<SplitPanelProps>(), {
  resizable: true,
  collapsible: false
})

const emit = defineEmits(splitPanelEmits)

const splitContext = inject(splitContextKey, null)

if (!splitContext) {
  throw new Error('[BSplitPanel] must be used inside <b-split>.')
}

const { layout, lazy, containerSize, panels, pxSizes } = splitContext
const { registerPanel, unregisterPanel, onCollapse, onMoveEnd, onMoveStart, onMoving } = splitContext

const panelRef = ref<HTMLDivElement>()
const instance = getCurrentInstance()!
const uid = instance.uid
const index = ref(0)

const setIndex = (value: number) => {
  index.value = value
}

const panelState = reactive<SplitPanelState>({
  uid,
  getVnode: () => instance.vnode,
  min: props.min,
  max: props.max,
  size: props.size,
  resizable: props.resizable,
  collapsible: normalizeCollapsible(props.collapsible),
  setIndex
})

const currentPanel = computed(() => panels.value[index.value])
const nextPanel = computed(() => panels.value[index.value + 1] || null)

const panelSize = computed(() => pxSizes.value[index.value] ?? 0)
const nextPanelSize = computed(() => pxSizes.value[index.value + 1] ?? 0)

const showBar = computed(() => index.value < panels.value.length - 1)

const isResizable = computed(() => {
  if (!nextPanel.value) return false
  if (!props.resizable || !nextPanel.value.resizable) return false

  if (panelSize.value === 0 && props.min !== undefined) {
    return false
  }

  if (nextPanelSize.value === 0 && nextPanel.value.min !== undefined) {
    return false
  }

  return true
})

const startCollapsible = computed(() =>
  canShowCollapse(currentPanel.value, panelSize.value, nextPanel.value, nextPanelSize.value)
)

const endCollapsible = computed(() =>
  canShowCollapse(nextPanel.value, nextPanelSize.value, currentPanel.value, panelSize.value)
)

function sizeToPixel(value: string | number | undefined) {
  if (isPercentSize(value)) {
    return getPercentSize(value) * containerSize.value
  }

  if (isPixelSize(value)) {
    return getPixelSize(value)
  }

  if (typeof value === 'number') {
    return value
  }

  return value === undefined ? undefined : Number(value)
}

let isSyncingFromPanel = false

watch(
  () => props.size,
  value => {
    if (isSyncingFromPanel) return

    if (!containerSize.value) {
      panelState.size = value
      return
    }

    const normalized = sizeToPixel(value)
    const min = sizeToPixel(props.min) ?? 0
    const max = sizeToPixel(props.max)

    if (normalized === undefined || Number.isNaN(normalized)) {
      panelState.size = undefined
      return
    }

    let finalSize = normalized
    finalSize = Math.max(finalSize, min)
    if (max !== undefined && !Number.isNaN(max)) {
      finalSize = Math.min(finalSize, max)
    }

    if (finalSize !== normalized) {
      emit('update:size', finalSize)
    }

    panelState.size = finalSize
  },
  { immediate: true }
)

watch(
  () => panelState.size,
  value => {
    if (value === props.size || value === undefined) return
    isSyncingFromPanel = true
    emit('update:size', value)
    nextTick(() => {
      isSyncingFromPanel = false
    })
  }
)

watch(
  () => props.resizable,
  value => {
    panelState.resizable = value
  }
)

watch(
  () => props.collapsible,
  value => {
    panelState.collapsible = normalizeCollapsible(value)
  },
  { immediate: true }
)

watch(
  () => [props.min, props.max] as const,
  ([min, max]) => {
    panelState.min = min
    panelState.max = max
  },
  { immediate: true }
)

registerPanel(panelState)

onBeforeUnmount(() => {
  unregisterPanel(uid)
})

defineExpose({
  splitterPanelRef: panelRef
})
</script>
