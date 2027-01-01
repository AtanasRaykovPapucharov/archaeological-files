import { useAppStore } from 'src/stores/app'
import { useAchievementStore } from 'src/stores/achievement'
/** Apply saved language and theme before first paint, and keep achievements watching the other stores. */
export default ({ store }) => {
  useAppStore(store).apply()
  useAchievementStore(store).watchAll()
}
