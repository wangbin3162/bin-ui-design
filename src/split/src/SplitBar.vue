<template>
  <div class="bin-split-bar" :class="[`is-${layout}`]">
    <button
      v-if="startCollapsible"
      class="bin-split-bar__collapse bin-split-bar__collapse-start"
      type="button"
      @click="emit('collapse', index, 'start')"
    >
      <slot name="start-collapsible">
        <span class="bin-split-bar__arrow" :class="[`is-${layout}`, 'is-start']"></span>
      </slot>
    </button>

    <div
      class="bin-split-bar__dragger"
      :class="[
        `is-${layout}`,
        {
          'is-active': isActive,
          'is-disabled': !resizable,
          'is-lazy': resizable && lazy
        }
      ]"
      @mousedown="onMouseDown"
      @touchstart="onTouchStart"
    >
      <span class="bin-split-bar__handle"></span>
    </div>

    <button
      v-if="endCollapsible"
      class="bin-split-bar__collapse bin-split-bar__collapse-end"
      type="button"
      @click="emit('collapse', index, 'end')"
    >
      <slot name="end-collapsible">
        <span class="bin-split-bar__arrow" :class="[`is-${layout}`, 'is-end']"></span>
      </slot>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SplitLayout } from './types'

defineOptions({
  name: 'BSplitBar'
})

const props = withDefaults(
  defineProps<{
    index: number
    layout?: SplitLayout
    resizable?: boolean
    lazy?: boolean
    startCollapsible?: boolean
    endCollapsible?: boolean
  }>(),
  {
    layout: 'horizontal',
    resizable: true,
    lazy: false,
    startCollapsible: false,
    endCollapsible: false
  }
)

const emit = defineEmits<{
  moveStart: [index: number]
  moving: [index: number, offset: number]
  moveEnd: [index: number]
  collapse: [index: number, type: 'start' | 'end']
}>()

const startPosition = ref<[number, number] | null>(null)

const isHorizontal = computed(() => props.layout === 'horizontal')
const isActive = computed(() => !!startPosition.value)

const getOffset = (pageX: number, pageY: number) => {
  if (!startPosition.value) return 0
  return isHorizontal.value ? pageX - startPosition.value[0] : pageY - startPosition.value[1]
}

const clearMouseEvents = () => {
  window.removeEventListener('mouseup', onMouseUp)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('touchend', onTouchEnd)
  window.removeEventListener('touchmove', onTouchMove)
}

const endMoving = () => {
  if (!startPosition.value) return
  startPosition.value = null
  clearMouseEvents()
  emit('moveEnd', props.index)
}

const onMouseMove = (event: MouseEvent) => {
  if (!startPosition.value) return
  emit('moving', props.index, getOffset(event.pageX, event.pageY))
}

const onTouchMove = (event: TouchEvent) => {
  if (!startPosition.value || event.touches.length !== 1) return
  event.preventDefault()
  const touch = event.touches[0]
  emit('moving', props.index, getOffset(touch.pageX, touch.pageY))
}

const onMouseUp = () => {
  endMoving()
}

const onTouchEnd = () => {
  endMoving()
}

const onMouseDown = (event: MouseEvent) => {
  if (!props.resizable) return
  startPosition.value = [event.pageX, event.pageY]
  emit('moveStart', props.index)
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('mousemove', onMouseMove)
}

const onTouchStart = (event: TouchEvent) => {
  if (!props.resizable || event.touches.length !== 1) return
  event.preventDefault()
  const touch = event.touches[0]
  startPosition.value = [touch.pageX, touch.pageY]
  emit('moveStart', props.index)
  window.addEventListener('touchend', onTouchEnd)
  window.addEventListener('touchmove', onTouchMove, { passive: false })
}
</script>
