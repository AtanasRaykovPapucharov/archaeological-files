import { L, byId } from '../helpers.js'
/** Ranks by total XP. */
export const ranks = [
  { xp: 0, name: L('Младши следовател', 'Junior Investigator') }, { xp: 120, name: L('Частен детектив', 'Private Detective') }, { xp: 300, name: L('Археологически следовател', 'Archaeological Investigator') },
  { xp: 550, name: L('Специалист по арт престъпления', 'Art Crime Specialist') }, { xp: 900, name: L('Старши детектив', 'Senior Detective') }, { xp: 1350, name: L('Главен следовател', 'Master Investigator') }, { xp: 2000, name: L('Международен детектив по наследството', 'International Heritage Detective') }
]
/* test(s) receives a plain snapshot built by useAchievementStore. goal/value power the progress bar. */
const A = (id, icon, name, text, value, goal) => ({ id, icon, name, text, value, goal })
const arts = (civ) => (s) => s.artefactsOf(civ)
export const achievements = [
  A('first-clue', 'search', L('Първа улика', 'First Clue'), L('Прибери първото доказателство.', 'Collect your first piece of evidence.'), (s) => s.evidence, 1),
  A('missing-artefact', 'help_outline', L('Липсващият артефакт', 'The Missing Artefact'), L('Отвори досието за фиалата в Копенхаген.', 'Open the case of the Copenhagen phiale.'), (s) => +s.seen('copen-1'), 1),
  A('forger', 'colorize', L('Чуждата ръка', 'Another’s Hand'), L('Реши загадката с лабораторния доклад.', 'Solve the laboratory report.'), (s) => +s.solved('lab'), 1),
  A('yat', 'history_edu', L('Буквата ѣ', 'The Letter Ѣ'), L('Разобличи удостоверението от 1938 г.', 'Expose the certificate of 1938.'), (s) => +s.solved('certificate'), 1),
  A('perfect', 'verified', L('Остро око', 'Sharp Eye'), L('Реши три загадки без грешка.', 'Solve three puzzles without a mistake.'), (s) => s.flawless, 3),
  A('board', 'hub', L('Червената нишка', 'The Red Thread'), L('Направи пет верни връзки на стената.', 'Make five correct links on the board.'), (s) => s.links, 5),
  A('all-evidence', 'inventory_2', L('Пълно досие', 'Full Dossier'), L('Събери двадесет улики.', 'Collect twenty pieces of evidence.'), (s) => s.evidence, 20),
  A('final', 'theater_comedy', L('Последното разкритие', 'The Final Revelation'), L('Стигни до истинския край.', 'Reach the true ending.'), (s) => +(s.ending('truth') || s.ending('trap')), 1),
  A('all-endings', 'alt_route', L('Петте края', 'The Five Endings'), L('Открий всички финали.', 'Discover every ending.'), (s) => s.endings, 5),
  A('bulgaria', 'flag', L('Българската връзка', 'The Bulgarian Connection'), L('Разгледай петте български съкровища в каталога.', 'View the five Bulgarian treasures in the catalogue.'), (s) => s.bulgarian, 5),
  A('greece', 'account_balance', L('Познавач на Древна Гърция', 'Ancient Greece Specialist'), L('Разгледай шест гръцки предмета.', 'View six Greek objects.'), arts('greece'), 6),
  A('egypt', 'change_history', L('Пазител на египетските тайни', 'Keeper of Egyptian Secrets'), L('Разгледай трите египетски шедьовъра.', 'View the three Egyptian masterpieces.'), arts('egypt'), 3),
  A('museums', 'museum', L('Музеен изследовател', 'Museum Explorer'), L('Посети профилите на десет музея.', 'Visit the profiles of ten museums.'), (s) => s.museums, 10),
  A('provenance', 'timeline', L('Майстор на произхода', 'Master of Provenance'), L('Реши четири случая в Лабораторията за фалшификати.', 'Solve four cases in the Forgery Lab.'), (s) => s.forgery, 4),
  A('crime', 'gavel', L('Следовател на арт престъпления', 'Art Crime Investigator'), L('Прочети осем истински случая.', 'Read eight real cases.'), (s) => s.crimes, 8),
  A('lost', 'public', L('Изгубената цивилизация', 'The Lost Civilization'), L('Разгледай десет загадки в Архива.', 'Open ten mysteries in the Archive.'), (s) => s.mysteries, 10),
  A('atlas', 'map', L('Картограф', 'Cartographer'), L('Отвори двадесет места от картата и каталога.', 'Open twenty sites from the map and catalogue.'), (s) => s.sites, 20),
  A('scholar', 'menu_book', L('Читалня', 'Reading Room'), L('Отговори вярно след дванадесет статии.', 'Answer correctly after twelve articles.'), (s) => s.articles, 12),
  A('collector', 'bookmark', L('Моята сбирка', 'My Collection'), L('Запази десет предмета.', 'Save ten objects.'), (s) => s.saved, 10),
  A('writer', 'edit_note', L('Теренен дневник', 'Field Notes'), L('Напиши три бележки в дневника.', 'Write three journal notes.'), (s) => s.notes, 3),
  A('daily', 'today', L('Всеки ден по една загадка', 'One Riddle a Day'), L('Реши седем дневни предизвикателства.', 'Solve seven daily challenges.'), (s) => s.daily, 7)
]
export const achievementMap = byId(achievements)
export const bulgarianTreasures = ['varna-gold', 'valchitran-treasure', 'panagyurishte-treasure', 'rogozen-treasure', 'seuthes-head']

/** Secret Archive: entries unlocked by progress, not by money. */
export const secrets = [
  { id: 'theopetra', need: 3, title: L('Стената в Теопетра', 'The Wall of Theopetra'), text: L('В пещерата Теопетра в Тесалия хора са преградили входа с каменна стена преди около 23 000 години, вероятно срещу ледения вятър. Тя е сред най-старите познати строежи на човека.', 'In Theopetra cave in Thessaly people walled off the entrance some 23,000 years ago, probably against the glacial wind. It is among the oldest known human constructions.'), wiki: 'Theopetra_Cave' },
  { id: 'ugarit', need: 7, title: L('Песента от Угарит', 'The Song of Ugarit'), text: L('Глинена плочка от около 1400 г. пр.Хр. пази хурийски химн с указания за струни на лира. Музиколозите се съгласяват за инструмента и спорят за мелодията.', 'A clay tablet of about 1400 BC preserves a Hurrian hymn with instructions for lyre strings. Musicologists agree on the instrument and argue about the melody.'), wiki: 'Hurrian_songs' },
  { id: 'tollense', need: 12, title: L('Битката, за която никой не пише', 'The Battle Nobody Wrote About'), text: L('В долината на Толензе в Германия около 1250 г. пр.Хр. се сражават вероятно хиляди. Няма писмен извор, няма име на войната, само кости, стрели и един мост.', 'In Germany’s Tollense valley perhaps thousands fought around 1250 BC. There is no written source and no name for the war, only bones, arrowheads and a causeway.'), wiki: 'Tollense_valley_battlefield' },
  { id: 'derveni', need: 17, title: L('Оцелелият от кладата', 'The Survivor of the Pyre'), text: L('Папирусът от Дервени оцелява, защото изгаря: овъглен в погребална клада около 340 г. пр.Хр., той става устойчив на гниене. Смятан е за най-старата запазена книга в Европа.', 'The Derveni papyrus survived because it burned: charred on a funeral pyre around 340 BC, it became immune to rot. It is considered the oldest surviving book in Europe.'), wiki: 'Derveni_papyrus' },
  { id: 'bacho', need: 22, title: L('Първите европейци от Дряново', 'The First Europeans from Dryanovo'), text: L('В пещерата Бачо Киро са открити останки на Homo sapiens на около 45 000 години. Изследване от 2021 г. показва, че тези хора са имали неандерталски предци само няколко поколения назад.', 'Bacho Kiro cave yielded Homo sapiens remains about 45,000 years old. A 2021 study showed that these people had Neanderthal ancestors only a few generations back.'), wiki: 'Bacho_Kiro_cave' }
]
