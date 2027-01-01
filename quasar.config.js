import { defineConfig } from '#q-app/wrappers'

// VITE_ONLINE_TILES=false builds a version that never calls an outside tile server.
export default defineConfig(() => ({
  boot: ['i18n', 'persistence'],
  css: ['tokens.css', 'app.css'],
  extras: ['material-icons'],
  build: {
    target: { browser: ['es2022', 'chrome115', 'firefox115', 'safari15'], node: 'node20' },
    vueRouterMode: 'hash',
    publicPath: './',
    env: { ONLINE_TILES: process.env.VITE_ONLINE_TILES !== 'false', LOCAL_PHOTOS: process.env.VITE_LOCAL_PHOTOS === 'true' },
    extendViteConf (conf) {
      conf.base = './' // relative paths: the build works from any folder
      conf.build = conf.build || {}
      conf.build.chunkSizeWarningLimit = 1500
      conf.build.assetsInlineLimit = 2048
      if (process.env.VITE_LOCAL_PHOTOS === 'true') { // hosted preview: a few larger files instead of one per page
        conf.build.cssCodeSplit = false
        conf.build.rolldownOptions = { output: { entryFileNames: 'a/[name].js', chunkFileNames: 'a/[name].js', assetFileNames: 'a/[name].[ext]', codeSplitting: { groups: [
          { name: 'map', test: /maplibre-gl|world-atlas|topojson|components[\\/]map[\\/]engine/, priority: 3 },
          { name: 'vendor', test: /node_modules/, priority: 2 },
          { name: 'content', test: /src[\\/](data|i18n)/, priority: 1 },
          { name: 'app', test: /src[\\/]/ }
        ] } } }
      }
    }
  },
  devServer: { open: true },
  framework: {
    config: { brand: { primary: '#c9a45c', secondary: '#7b2036', accent: '#8c6a3f', dark: '#142037', positive: '#5f7f52', negative: '#9c3244', info: '#4d6f92', warning: '#b98432' }, notify: { position: 'bottom', timeout: 3200 } },
    lang: 'bg', iconSet: 'material-icons',
    plugins: ['Notify', 'Dialog', 'Dark']
  },
  animations: []
}))
