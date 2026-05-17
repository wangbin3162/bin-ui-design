import type { ComputedRef, InjectionKey, Ref, VNode } from 'vue'

export type SplitLayout = 'horizontal' | 'vertical'

export interface SplitProps {
  layout?: SplitLayout
  lazy?: boolean
}

export interface SplitPanelCollapsible {
  start?: boolean
  end?: boolean
}

export interface SplitPanelProps {
  min?: string | number
  max?: string | number
  size?: string | number
  resizable?: boolean
  collapsible?: boolean | SplitPanelCollapsible
}

export interface SplitPanelState {
  uid: number
  getVnode: () => VNode
  min?: string | number
  max?: string | number
  size?: string | number
  resizable: boolean
  collapsible: SplitPanelCollapsible
  setIndex: (index: number) => void
}

export interface SplitContext {
  layout: Ref<SplitLayout>
  lazy: Ref<boolean>
  containerSize: Ref<number>
  panels: Ref<SplitPanelState[]>
  pxSizes: ComputedRef<number[]>
  movingIndex: Ref<number | null>
  lazyOffset: Ref<number>
  registerPanel: (panel: SplitPanelState) => void
  unregisterPanel: (uid: number) => void
  onMoveStart: (index: number) => void
  onMoving: (index: number, offset: number) => void
  onMoveEnd: (index: number) => void
  onCollapse: (index: number, type: 'start' | 'end') => void
}

export const splitContextKey: InjectionKey<SplitContext> = Symbol('splitContextKey')

export const splitEmits = {
  resizeStart: (_index: number, _sizes: number[]) => true,
  resize: (_index: number, _sizes: number[]) => true,
  resizeEnd: (_index: number, _sizes: number[]) => true,
  collapse: (_index: number, _type: 'start' | 'end', _sizes: number[]) => true
}

export const splitPanelEmits = {
  'update:size': (_value: string | number) => true
}
