import { pruneHelpers } from './scripts/vite-plugins.js'
export default { plugins: process.env.NODE_ENV === 'production' ? [pruneHelpers()] : [] }
