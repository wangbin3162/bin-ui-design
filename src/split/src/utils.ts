import type { SplitPanelCollapsible, SplitPanelState } from './types'

export function getPercentSize(value: string) {
  return Number(value.slice(0, -1)) / 100
}

export function getPixelSize(value: string) {
  return Number(value.slice(0, -2))
}

export function isPercentSize(value: string | number | undefined): value is string {
  return typeof value === 'string' && value.endsWith('%')
}

export function isPixelSize(value: string | number | undefined): value is string {
  return typeof value === 'string' && value.endsWith('px')
}

export function normalizeCollapsible(
  value: boolean | SplitPanelCollapsible | undefined
): SplitPanelCollapsible {
  if (value && typeof value === 'object') {
    return value
  }

  return {
    start: !!value,
    end: !!value
  }
}

export function canShowCollapse(
  panel: SplitPanelState | null | undefined,
  panelSize: number,
  siblingPanel: SplitPanelState | null | undefined,
  siblingSize: number
) {
  if (panel?.collapsible.end && panelSize > 0) {
    return true
  }

  if (siblingPanel?.collapsible.start && siblingSize === 0 && panelSize > 0) {
    return true
  }

  return false
}
