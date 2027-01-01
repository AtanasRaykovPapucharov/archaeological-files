/** Navigation tree shared by the header menus, the drawer and the home index. */
export const menu = [
  { id: 'novel', items: [['book', '/book', 'auto_stories'], ['case', '/case', 'folder_shared'], ['board', '/board', 'hub'], ['suspects', '/suspects', 'groups']] },
  { id: 'catalogue', items: [['artefacts', '/artefacts', 'diamond'], ['sites', '/sites', 'place'], ['museums', '/museums', 'museum'], ['compare', '/compare', 'compare'], ['technology', '/artefacts?tag=technology', 'settings'], ['photos', '/photos', 'photo_library']] },
  { id: 'archive', items: [['mysteries', '/mysteries', 'help_center'], ['dona', '/dona', 'balance'], ['crime', '/art-crime', 'gavel'], ['lost', '/art-crime?status=missing', 'search_off'], ['symbols', '/symbols', 'translate'], ['secret', '/secret', 'lock']] },
  { id: 'library', items: [['encyclopedia', '/encyclopedia', 'menu_book'], ['timeline', '/timeline', 'timeline'], ['civilizations', '/civilizations', 'language'], ['people', '/people', 'person'], ['lab', '/forgery-lab', 'biotech'], ['today', '/today', 'today']] },
  { id: 'mine', items: [['collection', '/collection', 'bookmark'], ['journal', '/journal', 'edit_note'], ['profile', '/profile', 'badge']] }
]
