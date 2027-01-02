/** Only the icons the app uses, as SVG paths. Replaces a 128 KB icon font.
 *  Add a name here when a new <q-icon name="…"> is used; `npm test` reports any that are missing. */
import {
  matAccountBalance, matAdd, matAltRoute, matArchitecture, matArchive, matArticle, matAutoStories, matBadge, matBalance, matBiotech, matBolt, matBook,
  matBookmark, matBookmarkBorder, matCases, matChangeHistory, matCheck, matCheckCircle, matChevronLeft, matChevronRight, matClear, matClose,
  matColorize, matCompare, matContentCopy, matDarkMode, matDesk, matDiamond, matDirectionsWalk, matDone, matDragHandle, matEdit, matEditNote,
  matErrorOutline, matEvent, matExpandMore, matExplore, matFlag, matFolderOpen, matFolderShared, matFoundation, matGavel, matGroups, matHelpCenter,
  matHelpOutline, matHistory, matHistoryEdu, matHome, matHub, matInfo, matInventory2, matIron, matKey, matLandscape, matLanguage, matLight,
  matLightMode, matLink, matList, matLock, matMap, matMenu, matMenuBook, matMuseum, matNote, matNotes, matOutlinedFlag, matPeople, matPerson, matPhoto,
  matPhotoLibrary, matPin, matPlace, matPsychologyAlt, matPublic, matPushPin, matRadioButtonUnchecked, matReceipt, matRecordVoiceOver, matRemove,
  matReport, matReportGmailerrorred, matRestartAlt, matRoute, matSailing, matSave, matScience, matSearch, matSearchOff, matSettings, matSignpost,
  matStickyNote2, matTaskAlt, matTheaterComedy, matTimeline, matToday, matTouchApp, matTour, matTranslate, matTravelExplore, matTune, matVerified, matWindow,
  matZoomIn, matZoomOut
} from '@quasar/extras/material-icons'

export const icons = {
  account_balance: matAccountBalance, add: matAdd, alt_route: matAltRoute, architecture: matArchitecture, archive: matArchive, article: matArticle,
  auto_stories: matAutoStories, badge: matBadge, balance: matBalance, biotech: matBiotech, bolt: matBolt, book: matBook, bookmark: matBookmark,
  bookmark_border: matBookmarkBorder, cases: matCases, change_history: matChangeHistory, check: matCheck, check_circle: matCheckCircle,
  chevron_left: matChevronLeft, chevron_right: matChevronRight, clear: matClear, close: matClose, colorize: matColorize, compare: matCompare,
  content_copy: matContentCopy, dark_mode: matDarkMode, desk: matDesk, diamond: matDiamond, directions_walk: matDirectionsWalk, done: matDone,
  drag_handle: matDragHandle, edit: matEdit, edit_note: matEditNote, error_outline: matErrorOutline, event: matEvent, expand_more: matExpandMore,
  explore: matExplore, flag: matFlag, folder_open: matFolderOpen, folder_shared: matFolderShared, foundation: matFoundation, gavel: matGavel,
  groups: matGroups, help_center: matHelpCenter, help_outline: matHelpOutline, history: matHistory, history_edu: matHistoryEdu, home: matHome,
  hub: matHub, info: matInfo, inventory_2: matInventory2, iron: matIron, key: matKey, landscape: matLandscape, language: matLanguage, light: matLight,
  light_mode: matLightMode, link: matLink, list: matList, lock: matLock, map: matMap, menu: matMenu, menu_book: matMenuBook, museum: matMuseum,
  note: matNote, notes: matNotes, outlined_flag: matOutlinedFlag, people: matPeople, person: matPerson, photo: matPhoto, photo_library: matPhotoLibrary,
  pin: matPin, place: matPlace, psychology_alt: matPsychologyAlt, public: matPublic, push_pin: matPushPin,
  radio_button_unchecked: matRadioButtonUnchecked, receipt: matReceipt, record_voice_over: matRecordVoiceOver, remove: matRemove, report: matReport,
  report_gmailerrorred: matReportGmailerrorred, restart_alt: matRestartAlt, route: matRoute, sailing: matSailing, save: matSave, science: matScience,
  search: matSearch, search_off: matSearchOff, settings: matSettings, signpost: matSignpost, sticky_note_2: matStickyNote2, task_alt: matTaskAlt,
  theater_comedy: matTheaterComedy, timeline: matTimeline, today: matToday, touch_app: matTouchApp, tour: matTour, translate: matTranslate,
  travel_explore: matTravelExplore, tune: matTune, verified: matVerified, window: matWindow, zoom_in: matZoomIn, zoom_out: matZoomOut
}
/** Used by Quasar for every <q-icon>. */
export const iconMapFn = (name) => (icons[name] ? { icon: icons[name] } : undefined)
