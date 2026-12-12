// Package the same no-save tour as a local HTML file. No server or external assets.
import { build } from 'vite'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

export async function showcase(output) {
  const assets = {}
  for (const folder of ['models', 'kesh']) {
    const parent = path.join('public', folder)
    for (const name of await readdir(parent, { recursive: true })) {
      const key = folder + '/' + name.split(path.sep).join('/')
      if (!/\.(webp|vox|json|bin\.gz)$/.test(key)) continue
      if (key.startsWith('models/arch/') && !/\/arch\/(tree|town-wall|barge|quay|square|mill|wheel|yard-.*)-\d+\.bin\.gz$/.test(key)) continue
      const data = await readFile(path.join(parent, name))
      const type = key.endsWith('.webp') ? 'image/webp' : 'application/octet-stream'
      assets[key] = 'data:' + type + ';base64,' + data.toString('base64')
    }
  }
  const result = await build({
    configFile: false,
    base: '/',
    publicDir: false,
    define: { 'location.search': JSON.stringify('?r=hd2d&showcase') },
    plugins: [{
      name: 'local-tour-media',
      enforce: 'pre',
      transform(code, id) {
        if (/\/src\/render\/(arch|modelFiles)\.ts$/.test(id)) {
          return code.replaceAll('fetch(', 'localData(')
        }
        if (id.endsWith('/src/render/kesh/art.ts')) {
          return code.replace("import.meta.env.BASE_URL + 'kesh/' + page + '.webp'", "tourAssets['kesh/' + page + '.webp']")
        }
      },
    }],
    build: {
      target: 'es2022', write: false, assetsInlineLimit: 1000000, cssCodeSplit: false,
      rollupOptions: { input: 'src/main.ts', output: { format: 'iife', inlineDynamicImports: true } },
    },
  })
  const script = result.output.find(f => f.type === 'chunk').code
  const css = result.output.find(f => f.fileName.endsWith('.css')).source
  const head = (await readFile('index.html', 'utf8')).split('<body>')[0].replace(/<link rel="icon"[^>]*>/, '')
  const html = head.replace('</head>', '<style>' + css + '</style></head>') +
    '<body><div id="app"></div><script>const tourAssets=' + JSON.stringify(assets) + ';' +
    'function localData(url){const data=tourAssets[url.slice(1)];return data?fetch(data):Promise.resolve(new Response(null,{status:404}))}' +
    script.replaceAll('</script', '<\\/script') + '</script></body></html>'
  await writeFile(output, html)
}
