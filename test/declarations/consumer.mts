// After pnpm build:lib, run pnpm exec tsc -p test/declarations (also with --module Node16).
// The standalone config uses package exports instead of the app's src alias.
import { BButton, BEmpty, BPopper, setConfig, type ButtonProps } from 'bin-ui-design'

export const button: InstanceType<typeof BButton>['$props'] = { size: 'small' }
export const empty: InstanceType<typeof BEmpty>['$props'] = { title: '暂无数据' }
export const popper: InstanceType<typeof BPopper>['$props'] = { trigger: 'click' }
setConfig({ zIndex: 2000 })

// @ts-expect-error The .ts re-export must retain the ButtonSize union.
export const invalid: ButtonProps = { size: 'invalid' }
// @ts-expect-error The Vue component's title must remain a string.
export const invalidTitle: typeof empty = { title: 42 }
// @ts-expect-error A missing declaration must not silently turn setConfig into any.
export const probe: symbol = setConfig
