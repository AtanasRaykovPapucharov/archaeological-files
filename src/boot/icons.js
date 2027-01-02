import { iconMapFn } from 'src/services/icons'
export default ({ app }) => { app.config.globalProperties.$q.iconMapFn = iconMapFn }
