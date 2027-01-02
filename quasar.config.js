import { defineConfig } from '#q-app/wrappers'
import { preloadFonts } from './scripts/vite-plugins.js'

// Three ways to build, chosen with environment variables:
//   npm run build            any static host or folder: relative paths, #/ addresses
//   APP_ROUTER=history …     a site at the root of a domain: /map instead of /#/map (vercel.json sets it)
//   npm run build:hosted     a preview that never calls an outside server
const hosted = process.env.VITE_LOCAL_PHOTOS === 'true'
const clean = process.env.APP_ROUTER === 'history'
const base = clean ? '/' : './'

export default defineConfig(() => ({
  boot: ['i18n', 'icons', 'persistence'],
  css: ['tokens.css', 'app.css'],
  extras: [],
  build: {
    target: { browser: ['es2022', 'chrome115', 'firefox115', 'safari15'], node: 'node22' },
    vueRouterMode: clean ? 'history' : 'hash',
    vueOptionsAPI: false,
    publicPath: base,
    env: { ONLINE_TILES: process.env.VITE_ONLINE_TILES !== 'false', LOCAL_PHOTOS: hosted },
    vitePlugins: [preloadFonts(['old-standard-tt-cyrillic-400-normal', 'commissioner-cyrillic-wght-normal'])],
    extendViteConf (conf) {
      conf.base = base
      conf.build = conf.build || {}
      conf.build.chunkSizeWarningLimit = 1200
      conf.build.assetsInlineLimit = 2048
      conf.define = { ...conf.define, __VUE_I18N_LEGACY_API__: false }
      // a handful of files that change at different times, instead of dozens of tiny ones or a single heavy one
      const groups = [
        { name: 'map', test: /maplibre-gl|data[\\/]geo|map[\\/]outlines|components[\\/]map[\\/]engine/, priority: 5 },
        { name: 'english', test: /i18n[\\/]en[\\/]/, priority: 4 },
        { name: 'vendor', test: /node_modules/, priority: 3 },
        { name: 'content', test: /src[\\/](data|i18n)/, priority: 2 },
        hosted ? { name: 'app', test: /src[\\/]/ } : { name: 'common', test: /src[\\/](components[\\/]common|composables|services|stores|boot)[\\/](?!GlobalSearch)/ }
      ]
      conf.build.rolldownOptions = { output: { codeSplitting: { groups }, ...(hosted && { entryFileNames: 'a/[name].js', chunkFileNames: 'a/[name].js', assetFileNames: 'a/[name].[ext]' }) } }
      if (hosted) conf.build.cssCodeSplit = false
    }
  },
  devServer: { open: true },
  framework: {
    config: { brand: { primary: '#c9a45c', secondary: '#7b2036', accent: '#8c6a3f', dark: '#142037', positive: '#5f7f52', negative: '#9c3244', info: '#4d6f92', warning: '#b98432' }, notify: { position: 'bottom', timeout: 3200 } },
    lang: 'bg', iconSet: 'svg-material-icons',
    plugins: ['Notify', 'Dialog', 'Dark']
  },
  animations: []
}))
