import { nextTick, defineComponent, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, test, expect, beforeAll, afterAll } from 'vitest'
import { BSplit, BSplitPanel } from '../index'

const originalClientWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth')
const originalClientHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientHeight')

function parsePixelValue(value: string) {
  if (!value.endsWith('px')) return 0
  return Number(value.slice(0, -2))
}

function getPanelSizes(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('.bin-split-panel').map(panel => panel.attributes('style'))
}

async function mountReady(component: Parameters<typeof mount>[0]) {
  const wrapper = mount(component, {
    attachTo: document.body
  })
  await nextTick()
  await nextTick()
  return wrapper
}

async function simulateDrag(wrapper: ReturnType<typeof mount>, barIndex: number, start: number, end: number) {
  const dragger = wrapper.findAll('.bin-split-bar__dragger')[barIndex]
  const mouseDown = new MouseEvent('mousedown', { bubbles: true })
  Object.defineProperty(mouseDown, 'pageX', { value: start })
  Object.defineProperty(mouseDown, 'pageY', { value: start })
  dragger.element.dispatchEvent(mouseDown)

  const mouseMove = new MouseEvent('mousemove', { bubbles: true })
  Object.defineProperty(mouseMove, 'pageX', { value: end })
  Object.defineProperty(mouseMove, 'pageY', { value: end })
  window.dispatchEvent(mouseMove)
  await nextTick()

  const mouseUp = new MouseEvent('mouseup', { bubbles: true })
  Object.defineProperty(mouseUp, 'pageX', { value: end })
  Object.defineProperty(mouseUp, 'pageY', { value: end })
  window.dispatchEvent(mouseUp)
  await nextTick()
  await nextTick()
}

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
    configurable: true,
    get() {
      return parsePixelValue((this as HTMLElement).style.width || '0px')
    }
  })

  Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
    configurable: true,
    get() {
      return parsePixelValue((this as HTMLElement).style.height || '0px')
    }
  })
})

afterAll(() => {
  if (originalClientWidth) {
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', originalClientWidth)
  }

  if (originalClientHeight) {
    Object.defineProperty(HTMLElement.prototype, 'clientHeight', originalClientHeight)
  }
})

describe('Split', () => {
  test('renders horizontal and vertical layouts', async () => {
    const Demo = defineComponent({
      components: {
        BSplit,
        BSplitPanel
      },
      template: `
        <div>
          <BSplit style="width: 400px; height: 240px;">
            <BSplitPanel>Left</BSplitPanel>
            <BSplitPanel>Right</BSplitPanel>
          </BSplit>
          <BSplit style="width: 400px; height: 240px;" layout="vertical">
            <BSplitPanel>Top</BSplitPanel>
            <BSplitPanel>Bottom</BSplitPanel>
          </BSplit>
        </div>
      `
    })

    const wrapper = await mountReady(Demo)

    expect(wrapper.findAll('.bin-split')).toHaveLength(2)
    expect(wrapper.findAll('.bin-split--horizontal')).toHaveLength(1)
    expect(wrapper.findAll('.bin-split--vertical')).toHaveLength(1)
    expect(wrapper.findAll('.bin-split-panel')).toHaveLength(4)
  })

  test('respects min and max constraints while dragging', async () => {
    const Demo = defineComponent({
      components: {
        BSplit,
        BSplitPanel
      },
      template: `
        <BSplit style="width: 400px; height: 240px;">
          <BSplitPanel :size="150" :min="100" :max="200">Left</BSplitPanel>
          <BSplitPanel>Right</BSplitPanel>
        </BSplit>
      `
    })

    const wrapper = await mountReady(Demo)

    expect(getPanelSizes(wrapper)[0]).toContain('flex-basis: 150px;')

    await simulateDrag(wrapper, 0, 150, 50)
    expect(getPanelSizes(wrapper)[0]).toContain('flex-basis: 100px;')

    await simulateDrag(wrapper, 0, 100, 260)
    expect(getPanelSizes(wrapper)[0]).toContain('flex-basis: 200px;')
  })

  test('supports collapse and restore', async () => {
    const Demo = defineComponent({
      components: {
        BSplit,
        BSplitPanel
      },
      template: `
        <BSplit style="width: 400px; height: 240px;">
          <BSplitPanel :size="150" collapsible>Left</BSplitPanel>
          <BSplitPanel collapsible>Right</BSplitPanel>
        </BSplit>
      `
    })

    const wrapper = await mountReady(Demo)

    const startButton = wrapper.find('.bin-split-bar__collapse-start')
    const endButton = wrapper.find('.bin-split-bar__collapse-end')

    await startButton.trigger('click')
    await nextTick()
    expect(getPanelSizes(wrapper)[0]).toContain('flex-basis: 0px;')

    await endButton.trigger('click')
    await nextTick()
    expect(getPanelSizes(wrapper)[0]).toContain('flex-basis: 150px;')
  })

  test('disables dragging when an adjacent panel is not resizable', async () => {
    const Demo = defineComponent({
      components: {
        BSplit,
        BSplitPanel
      },
      template: `
        <BSplit style="width: 400px; height: 240px;">
          <BSplitPanel size="25%">One</BSplitPanel>
          <BSplitPanel :size="180" :resizable="false">Two</BSplitPanel>
          <BSplitPanel>Three</BSplitPanel>
        </BSplit>
      `
    })

    const wrapper = await mountReady(Demo)

    const firstDragger = wrapper.findAll('.bin-split-bar__dragger')[0]
    expect(firstDragger.classes()).toContain('is-disabled')

    const sizesBefore = [...getPanelSizes(wrapper)]
    await simulateDrag(wrapper, 0, 100, 220)
    expect(getPanelSizes(wrapper)).toEqual(sizesBefore)
  })

  test('updates v-model:size after drag end in lazy mode', async () => {
    const Demo = defineComponent({
      setup() {
        const size = ref(120)
        return {
          size
        }
      },
      components: {
        BSplit,
        BSplitPanel
      },
      template: `
        <BSplit style="width: 400px; height: 240px;" lazy>
          <BSplitPanel v-model:size="size" :min="80">
            <div>{{ size }}px</div>
          </BSplitPanel>
          <BSplitPanel>Right</BSplitPanel>
        </BSplit>
      `
    })

    const wrapper = await mountReady(Demo)
    const dragger = wrapper.find('.bin-split-bar__dragger')

    const mouseDown = new MouseEvent('mousedown', { bubbles: true })
    Object.defineProperty(mouseDown, 'pageX', { value: 120 })
    Object.defineProperty(mouseDown, 'pageY', { value: 120 })
    dragger.element.dispatchEvent(mouseDown)

    const mouseMove = new MouseEvent('mousemove', { bubbles: true })
    Object.defineProperty(mouseMove, 'pageX', { value: 200 })
    Object.defineProperty(mouseMove, 'pageY', { value: 120 })
    window.dispatchEvent(mouseMove)
    await nextTick()

    expect(wrapper.text()).toContain('120px')

    const mouseUp = new MouseEvent('mouseup', { bubbles: true })
    Object.defineProperty(mouseUp, 'pageX', { value: 200 })
    Object.defineProperty(mouseUp, 'pageY', { value: 120 })
    window.dispatchEvent(mouseUp)
    await nextTick()
    await nextTick()

    expect(wrapper.text()).toContain('200px')
  })
})
