<template>
  <div ref="splitRef" class="bin-split" :class="[`bin-split--${layout}`]" :style="splitStyles">
    <slot></slot>
    <div
      v-if="movingIndex !== null"
      class="bin-split__mask"
      :class="[`is-${layout}`]"
    ></div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  readonly,
  ref,
  toRef,
  watch
} from 'vue'
import { addResizeListener, removeResizeListener } from '../../_utils/resize-event'
import { splitContextKey, splitEmits } from './types'
import { getPixelSize, getPercentSize, isPercentSize, isPixelSize } from './utils'

import type { SplitPanelState, SplitProps } from './types'

defineOptions({
  name: 'BSplit'
})

const props = withDefaults(defineProps<SplitProps>(), {
  layout: 'horizontal',
  lazy: false
})

const emit = defineEmits(splitEmits)

const layout = toRef(props, 'layout')
const lazy = toRef(props, 'lazy')
const splitRef = ref<HTMLDivElement>()
const containerSize = ref(0)
const panels = ref<SplitPanelState[]>([])
const percentSizes = ref<number[]>([])
const movingIndex = ref<number | null>(null)
const lazyOffset = ref(0)

let cachedSizes: number[] = []
let commitLazyUpdate = () => {}
const collapsedCache = new Map<number, number>()

const updateContainerSize = () => {
  const element = splitRef.value
  if (!element) return
  containerSize.value = props.layout === 'horizontal' ? element.clientWidth : element.clientHeight
}

const registerPanel = (panel: SplitPanelState) => {
  panels.value = [...panels.value, panel]
  syncPanelIndexes()
}

const unregisterPanel = (uid: number) => {
  panels.value = panels.value.filter(panel => panel.uid !== uid)
  syncPanelIndexes()
}

const syncPanelIndexes = () => {
  panels.value.forEach((panel, index) => {
    panel.setIndex(index)
  })
}

const pixelToPercent = (value: number) => {
  if (!containerSize.value) return 0
  return value / containerSize.value
}

const sizeToPercent = (value: string | number | undefined) => {
  if (isPercentSize(value)) {
    return getPercentSize(value)
  }

  if (isPixelSize(value)) {
    return pixelToPercent(getPixelSize(value))
  }

  if (typeof value === 'number') {
    return pixelToPercent(value)
  }

  if (typeof value === 'string') {
    const numeric = Number(value)
    if (!Number.isNaN(numeric)) {
      return pixelToPercent(numeric)
    }
  }

  return undefined
}

const getLimitSize = (value: string | number | undefined, fallback: number) => {
  if (isPercentSize(value)) {
    return getPercentSize(value) * containerSize.value
  }

  if (isPixelSize(value)) {
    return getPixelSize(value)
  }

  if (typeof value === 'number') {
    return value
  }

  if (typeof value === 'string') {
    const numeric = Number(value)
    return Number.isNaN(numeric) ? fallback : numeric
  }

  return fallback
}

const pxSizes = computed(() => percentSizes.value.map(size => size * containerSize.value))

const normalizePercentSizes = () => {
  const panelCount = panels.value.length
  if (!panelCount) {
    percentSizes.value = []
    return
  }

  let emptyCount = 0
  let sizes = panels.value.map(panel => {
    const size = sizeToPercent(panel.size)
    if (size === undefined || !Number.isFinite(size)) {
      emptyCount += 1
      return undefined
    }

    return size
  })

  const total = sizes.reduce((sum, size) => sum + (size ?? 0), 0)

  if (total > 1 || emptyCount === 0) {
    const scale = total === 0 ? 0 : 1 / total
    sizes = sizes.map(size => (size === undefined ? 0 : size * scale))
  } else {
    const rest = (1 - total) / emptyCount
    sizes = sizes.map(size => (size === undefined ? rest : size))
  }

  percentSizes.value = sizes as number[]
}

const applyPanelSizes = (sizes: number[]) => {
  panels.value.forEach((panel, index) => {
    panel.size = sizes[index]
  })
}

const onMoveStart = (index: number) => {
  movingIndex.value = index
  lazyOffset.value = 0
  cachedSizes = [...pxSizes.value]
  emit('resizeStart', index, cachedSizes)
}

const onMoving = (index: number, offset: number) => {
  if (!cachedSizes.length) return

  const nextIndex = index + 1
  if (nextIndex >= cachedSizes.length) return

  const sizes = [...cachedSizes]
  const startMin = getLimitSize(panels.value[index]?.min, 0)
  const endMin = getLimitSize(panels.value[nextIndex]?.min, 0)
  const startMax = getLimitSize(panels.value[index]?.max, containerSize.value)
  const endMax = getLimitSize(panels.value[nextIndex]?.max, containerSize.value)

  let nextOffset = offset

  if (sizes[index] + nextOffset < startMin) {
    nextOffset = startMin - sizes[index]
  }

  if (sizes[nextIndex] - nextOffset < endMin) {
    nextOffset = sizes[nextIndex] - endMin
  }

  if (sizes[index] + nextOffset > startMax) {
    nextOffset = startMax - sizes[index]
  }

  if (sizes[nextIndex] - nextOffset > endMax) {
    nextOffset = sizes[nextIndex] - endMax
  }

  sizes[index] += nextOffset
  sizes[nextIndex] -= nextOffset
  lazyOffset.value = nextOffset

  commitLazyUpdate = () => {
    applyPanelSizes(sizes)
    commitLazyUpdate = () => {}
  }

  if (!props.lazy) {
    commitLazyUpdate()
    emit('resize', index, pxSizes.value)
  } else {
    emit('resize', index, sizes)
  }
}

const onMoveEnd = async (index: number) => {
  if (props.lazy) {
    commitLazyUpdate()
  }

  movingIndex.value = null
  lazyOffset.value = 0
  cachedSizes = []
  await nextTick()
  emit('resizeEnd', index, pxSizes.value)
}

const onCollapse = (index: number, type: 'start' | 'end') => {
  const sizes = [...pxSizes.value]
  const currentIndex = type === 'start' ? index : index + 1
  const targetIndex = type === 'start' ? index + 1 : index
  const currentSize = sizes[currentIndex] ?? 0
  const targetSize = sizes[targetIndex] ?? 0

  if (currentSize !== 0 && targetSize !== 0) {
    sizes[currentIndex] = 0
    sizes[targetIndex] = targetSize + currentSize
    collapsedCache.set(index, currentSize)
  } else {
    const total = currentSize + targetSize
    const restoreSize = Math.min(
      Math.max(
        collapsedCache.get(index) ?? getLimitSize(panels.value[currentIndex]?.min, 0),
        getLimitSize(panels.value[currentIndex]?.min, 0)
      ),
      total
    )

    sizes[targetIndex] = restoreSize
    sizes[currentIndex] = total - restoreSize
  }

  applyPanelSizes(sizes)
  emit('collapse', index, type, sizes)
}

const splitStyles = computed(() => ({
  '--bin-split-bar-offset': props.lazy ? `${lazyOffset.value}px` : '0px'
}))

watch(
  () => [panels.value.map(panel => panel.size), containerSize.value, props.layout],
  () => {
    normalizePercentSizes()
  },
  { deep: true, immediate: true }
)

watch(
  () => props.lazy,
  value => {
    if (!value && lazyOffset.value) {
      commitLazyUpdate()
      lazyOffset.value = 0
    }
  }
)

watch(
  () => props.layout,
  () => {
    nextTick(() => updateContainerSize())
  }
)

provide(splitContextKey, {
  layout,
  lazy,
  containerSize: readonly(containerSize) as typeof containerSize,
  panels,
  pxSizes,
  movingIndex,
  lazyOffset,
  registerPanel,
  unregisterPanel,
  onMoveStart,
  onMoving,
  onMoveEnd,
  onCollapse
})

onMounted(() => {
  updateContainerSize()
  addResizeListener(splitRef.value || null, updateContainerSize)
})

onBeforeUnmount(() => {
  removeResizeListener(splitRef.value || null, updateContainerSize)
})
</script>
