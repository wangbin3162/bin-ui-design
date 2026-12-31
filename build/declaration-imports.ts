import { dirname, relative, resolve } from 'node:path'
import ts from 'typescript'
import { root } from './util-path.ts'

export const declarationDirs = ['es', 'lib', 'dist/@types']

// vite-plugin-dts copies the primary output to the other directories. Resolve against
// the source tree, since sibling declarations may not have been written yet.
export function rewriteDeclarationImports(filePath: string, content: string) {
  const file = relative(resolve(root, declarationDirs[0]), filePath)
  if (file.startsWith('..') || !file.endsWith('.d.ts')) return

  const sourceDir = resolve(root, dirname(file))
  const { importedFiles } = ts.preProcessFile(content)
  // Work backwards to keep offsets valid for imports, re-exports and inline import() types.
  for (const { fileName, pos, end } of importedFiles.sort((a, b) => b.pos - a.pos)) {
    if (!/^\.\.?($|\/)/.test(fileName)) continue

    const name = fileName.replace(/\.tsx?$/, '')
    // Keep the SFC suffix: Button.vue.js resolves to Button.vue.d.ts.
    const target = [name, `${name}/index`].find(candidate => {
      const source = resolve(sourceDir, candidate)
      if (candidate.endsWith('.vue')) return ts.sys.fileExists(source)
      return ts.sys.fileExists(`${source}.ts`) || ts.sys.fileExists(`${source}.tsx`)
    })
    if (!target) continue

    // Offsets start at the opening quote. Leave escaped literals intact.
    if (content.slice(pos + 1, end + 1) !== fileName) continue
    content = content.slice(0, pos + 1) + `${target}.js` + content.slice(end + 1)
  }
  return { content }
}
