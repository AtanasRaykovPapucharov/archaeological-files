import { L, at, src } from '../helpers.js'

export default [
  {
    id: 'antikythera-mechanism', type: 'mechanical', name: L('Антикитерски механизъм', 'Antikythera Mechanism'),
    alt: ['Μηχανισμός των Αντικυθήρων'], period: 'classical', year: -150, civ: 'greece', country: 'GR',
    date: L('Оценките варират между ок. 205 и 60 г. пр.Хр.', 'Estimates range between c. 205 and 60 BC'),
    origin: null,
    found: { place: L('Корабокрушение край остров Антикитера', 'Shipwreck off the island of Antikythera'), date: '1901', by: L('Гмуркачи за сюнгери от остров Сими; зъбното колело забелязват Валериос и Спиридон Стаис на 17 май 1902 г.', 'Sponge divers from Symi; the gear wheel was noticed by Valerios and Spyridon Stais on 17 May 1902'), site: 'antikythera-wreck', at: at(23.31, 35.89, 'approx') },
    material: L('Бронз; останки от дървена кутия', 'Bronze; traces of a wooden case'), dim: L('Фрагмент A: 18 × 15 см', 'Fragment A: 18 × 15 cm'), weight: null, inv: 'X 15087',
    museum: 'nam-athens', custody: 'owned', owner: L('Гръцката държава', 'The Greek state'), auth: 'authentic', status: 'research',
    desc: L('Ръчно задвижван бронзов калкулатор, който е показвал положението на Слънцето и Луната, фазите на Луната и циклите на затъмненията. Запазени са 82 фрагмента; компютърната томография разкрива поне 30 зъбни колела и хиляди букви от гръцки надписи.', 'A hand-cranked bronze calculator that showed the positions of the Sun and Moon, lunar phases and eclipse cycles. Eighty-two fragments survive; CT scanning revealed at least 30 gears and thousands of letters of Greek text.'),
    sig: L('Нищо със сравнима сложност не е познато от следващите повече от хиляда години. Механизмът показва, че елинистическата механика е била далеч по-развита, отколкото подсказват писмените извори.', 'Nothing of comparable complexity is known for more than a thousand years afterwards. It shows that Hellenistic engineering was far ahead of what the written sources suggest.'),
    debate: L('Спорни са датата, мястото на изработка и устройството на планетния дисплей. Проучвания от 2020 г. насам поддържат, че външният пръстен е имал 354 деления, тоест лунен календар, а не 365.', 'The date, place of manufacture and planetary display are all debated. Studies since 2020 argue that the outer ring had 354 divisions, a lunar calendar, rather than 365.'),
    prov: [['ок. 60 г. пр.Хр.|c. 60 BC', L('Потъва с римски товарен кораб', 'Sinks with a Roman cargo ship')], ['1901', L('Изваден от морето и предаден на музея в Атина', 'Raised from the sea and delivered to the museum in Athens')], ['1951–1974', L('Дерек де Сола Прайс изследва фрагментите и публикува първата цялостна реконструкция', 'Derek de Solla Price studies the fragments and publishes the first full reconstruction')], ['2005', L('Томография с висока резолюция разчита скритите надписи', 'High-resolution tomography reads the hidden inscriptions')]],
    rel: ['antikythera-youth', 'nebra-sky-disc', 'phaistos-disc'], tags: ['astronomy', 'technology', 'shipwreck'],
    sources: [src.wiki('Antikythera mechanism', 'Antikythera_mechanism'), src.web('Freeth et al., Nature 444 (2006), 587–591', 'https://doi.org/10.1038/nature05357'), src.web('National Archaeological Museum, Athens', 'https://www.namuseum.gr/en/'), src.book('A. Jones, A Portable Cosmos, Oxford University Press, 2017')]
  },
  {
    id: 'antikythera-youth', type: 'statue', name: L('Ефебът от Антикитера', 'Antikythera Youth'), alt: ['Antikythera Ephebe'],
    period: 'classical', year: -335, civ: 'greece', country: 'GR', date: L('ок. 340–330 г. пр.Хр.', 'c. 340–330 BC'), origin: null,
    found: { place: L('Корабокрушение край Антикитера', 'Antikythera shipwreck'), date: '1900', by: L('Гмуркачи за сюнгери', 'Sponge divers'), site: 'antikythera-wreck', at: at(23.31, 35.89, 'approx') },
    material: L('Бронз', 'Bronze'), dim: L('Височина ок. 1,96 м', 'Height c. 1.96 m'), weight: null, inv: 'X 13396', museum: 'nam-athens', custody: 'owned', owner: L('Гръцката държава', 'The Greek state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Бронзова статуя на гол младеж с протегната дясна ръка, извадена на парчета от същия кораб, който е носил и механизма. Предметът в ръката му липсва.', 'A bronze statue of a nude youth with an outstretched right hand, raised in pieces from the same ship that carried the mechanism. The object he held is missing.'),
    sig: L('Една от малкото оцелели едромащабни гръцки бронзови статуи: повечето са били претопявани още в древността.', 'One of the few surviving large Greek bronzes: most were melted down already in antiquity.'),
    debate: L('Предлагани са Парис с ябълката, Персей с главата на Медуза и атлет. Нито една идентификация не е доказана.', 'Paris with the apple, Perseus with the head of Medusa and an athlete have all been proposed. None is proven.'),
    prov: [['1900–1901', L('Изваден на фрагменти', 'Raised in fragments')], ['1950-те|1950s', L('Нова реставрация поправя позата', 'A new restoration corrects the pose')]],
    rel: ['antikythera-mechanism', 'nike-samothrace'], tags: ['shipwreck'],
    sources: [src.wiki('Antikythera Ephebe', 'Antikythera_Ephebe'), src.web('National Archaeological Museum, Athens', 'https://www.namuseum.gr/en/')]
  },
  {
    id: 'phaistos-disc', type: 'inscription', name: L('Дискът от Фестос', 'Phaistos Disc'), alt: ['Δίσκος της Φαιστού'], period: 'bronze', year: -1700, civ: 'greece', country: 'GR',
    date: L('Вероятно ок. 1700 г. пр.Хр.; датировката е спорна', 'Probably c. 1700 BC; the date is debated'), origin: null,
    found: { place: L('Минойският дворец във Фестос, Крит', 'Minoan palace of Phaistos, Crete'), date: '1908-07-03', by: L('Италианска мисия, Луиджи Перние', 'Italian mission, Luigi Pernier'), site: null, at: at(24.815, 35.051) },
    material: L('Печена глина', 'Fired clay'), dim: L('Диаметър ок. 16 см', 'Diameter c. 16 cm'), weight: null, inv: 'AE 1358', museum: 'heraklion', custody: 'owned', owner: L('Гръцката държава', 'The Greek state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Глинен диск, покрит от двете страни със спирала от 45 различни знака, отпечатани с готови печати върху мократа глина. Няма друг сигурен текст със същата писменост.', 'A clay disc covered on both sides with a spiral of 45 distinct signs, pressed into the wet clay with ready-made stamps. No other certain text in the same script exists.'),
    sig: L('Текстът е твърде кратък, за да бъде проверено което и да е от десетките предложени разчитания.', 'The text is too short for any of the dozens of proposed decipherments to be tested.'),
    debate: L('Повечето специалисти приемат диска за автентичен минойски предмет. Търговецът Джером Айзенберг предполага през 2008 г., че е фалшификат, но тезата не е приета.', 'Most specialists accept the disc as a genuine Minoan object. In 2008 the dealer Jerome Eisenberg argued it was a forgery; the claim has not been accepted.'),
    prov: [['1908', L('Открит в помещение 8 на двореца', 'Found in room 8 of the palace')], ['след 1908|after 1908', L('Археологически музей в Ираклион', 'Heraklion Archaeological Museum')]],
    rel: ['antikythera-mechanism', 'voynich-manuscript'], tags: ['undeciphered'],
    sources: [src.wiki('Phaistos Disc', 'Phaistos_Disc'), src.web('Heraklion Archaeological Museum', 'https://www.heraklionmuseum.gr/en/')]
  },
  {
    id: 'mask-agamemnon', type: 'mask', name: L('Маската на Агамемнон', 'Mask of Agamemnon'), alt: [], period: 'bronze', year: -1525, civ: 'greece', country: 'GR', date: L('ок. 1550–1500 г. пр.Хр.', 'c. 1550–1500 BC'), origin: L('Микена', 'Mycenae'),
    found: { place: L('Гробен кръг A, Микена', 'Grave Circle A, Mycenae'), date: '1876', by: L('Хайнрих Шлиман', 'Heinrich Schliemann'), site: null, at: at(22.756, 37.730) },
    material: L('Злато', 'Gold'), dim: null, weight: null, inv: 'Π 624', museum: 'nam-athens', custody: 'owned', owner: L('Гръцката държава', 'The Greek state'), auth: 'authentic', status: 'established',
    desc: L('Погребална маска от изчукан златен лист. Шлиман вярва, че е открил лицето на Агамемнон, но гробът е с около три столетия по-стар от времето, в което традицията поставя Троянската война.', 'A funerary mask of hammered gold sheet. Schliemann believed he had found the face of Agamemnon, but the grave is about three centuries older than the traditional date of the Trojan War.'),
    sig: L('Най-известният образ на микенския елит и предупреждение колко лесно името изпреварва доказателството.', 'The best-known image of the Mycenaean elite, and a warning about how easily a name can outrun the evidence.'),
    debate: L('През 1999 г. Уилям Колдър и Дейвид Трейл поставят под въпрос автентичността ѝ заради необичайните мустаци и брада. Повечето учени отхвърлят съмнението.', 'In 1999 William Calder and David Traill questioned its authenticity because of the unusual moustache and beard. Most scholars reject the doubt.'),
    prov: [['1876', L('Разкрита в гроб V', 'Uncovered in Grave V')], ['след 1876|after 1876', L('Национален археологически музей, Атина', 'National Archaeological Museum, Athens')]],
    rel: ['tutankhamun-mask', 'priam-treasure', 'varna-gold'], tags: ['gold', 'burial'],
    sources: [src.wiki('Mask of Agamemnon', 'Mask_of_Agamemnon'), src.web('National Archaeological Museum, Athens', 'https://www.namuseum.gr/en/')]
  },
  {
    id: 'nike-samothrace', type: 'statue', name: L('Нике от Самотраки', 'Winged Victory of Samothrace'), alt: ['Victoire de Samothrace'], period: 'classical', year: -190, civ: 'greece', country: 'GR', date: L('ок. 200–190 г. пр.Хр.', 'c. 200–190 BC'), origin: null,
    found: { place: L('Светилището на Великите богове, Самотраки', 'Sanctuary of the Great Gods, Samothrace'), date: '1863-04', by: L('Шарл Шампоазо', 'Charles Champoiseau'), site: null, at: at(25.530, 40.501) },
    material: L('Пароски и родоски мрамор', 'Parian and Rhodian marble'), dim: L('Статуя 2,75 м; с кораба 5,12 м', 'Statue 2.75 m; with the ship 5.12 m'), weight: null, inv: 'Ma 2369', museum: 'louvre', custody: 'owned', owner: L('Френската държава', 'The French state'), auth: 'authentic', status: 'established',
    desc: L('Богинята на победата каца върху носа на военен кораб. Паметникът вероятно отбелязва морска победа, но коя точно, не е известно.', 'The goddess of victory alights on the prow of a warship. The monument probably marks a naval victory, but which one is not known.'),
    sig: L('Един от върховете на елинистическата скулптура: мокрият плат и вятърът са изваяни като движение.', 'One of the summits of Hellenistic sculpture: wet cloth and wind carved as motion.'), debate: null,
    prov: [['1863', L('Изпратена във Франция от вицеконсула Шампоазо', 'Sent to France by the vice-consul Champoiseau')], ['1884', L('Поставена на стълбището „Дарю“ в Лувъра', 'Placed on the Daru staircase of the Louvre')], ['1939–1945', L('Евакуирана в замъка Валансе', 'Evacuated to the Château de Valençay')]],
    rel: ['antikythera-youth', 'parthenon-sculptures'], tags: [],
    sources: [src.wiki('Winged Victory of Samothrace', 'Winged_Victory_of_Samothrace'), src.web('Louvre Collections', 'https://collections.louvre.fr/en/')]
  },
  {
    id: 'parthenon-sculptures', type: 'relief', name: L('Партенонските скулптури', 'Parthenon Sculptures'), alt: ['Elgin Marbles'], period: 'classical', year: -440, civ: 'greece', country: 'GR', date: L('447–432 г. пр.Хр.', '447–432 BC'), origin: L('Атина, работилница около Фидий', 'Athens, workshop around Pheidias'),
    found: { place: L('Акрополът, Атина (свалени от сградата)', 'The Acropolis, Athens (removed from the building)'), date: '1801–1805', by: L('Агенти на лорд Елгин', 'Agents of Lord Elgin'), site: null, at: at(23.7266, 37.9715) },
    material: L('Пентелийски мрамор', 'Pentelic marble'), dim: L('Около 75 м от фриза, 15 метопи, 17 фигури', 'About 75 m of frieze, 15 metopes, 17 figures'), weight: null, inv: '1816,0610', museum: 'british-museum', custody: 'disputed', owner: L('Попечителите на Британския музей; Гърция оспорва законността на придобиването', 'The Trustees of the British Museum; Greece contests the legality of the acquisition'), auth: 'authentic', status: 'established',
    desc: L('Фризът, метопите и фронтоните на Партенона са разделени главно между Лондон и Атина. Лорд Елгин твърди, че е имал разрешение от османските власти; оригиналът на фермана не е намерен, познат е само италиански превод.', 'The frieze, metopes and pediments of the Parthenon are divided mainly between London and Athens. Lord Elgin claimed permission from the Ottoman authorities; the original firman has not been found, only an Italian translation.'),
    sig: L('Най-известният спор за реституция в света и образцов пример защо музей, собственик и място на произход са три различни въпроса.', 'The world’s best-known restitution dispute, and a textbook case of why museum, owner and place of origin are three separate questions.'),
    debate: L('Гърция иска трайно връщане. Британски закон от 1963 г. силно ограничава музея да се освобождава от предмети от колекцията си.', 'Greece seeks permanent return. A British statute of 1963 severely restricts the museum from disposing of objects in its collection.'),
    prov: [['1687', L('Венециански обстрел взривява барута в Партенона', 'Venetian shelling detonates gunpowder stored in the Parthenon')], ['1801–1805', L('Свалени от екипа на Елгин', 'Removed by Elgin’s team')], ['1816', L('Парламентът ги купува и ги предава на Британския музей', 'Bought by Parliament and passed to the British Museum')], ['1983', L('Гърция отправя официално искане за връщане', 'Greece makes a formal request for return')]],
    claim: L('Искане за реституция от Гърция', 'Restitution claim by Greece'), rel: ['nike-samothrace', 'hoa-hakananaia', 'benin-bronzes'], tags: ['restitution'],
    sources: [src.wiki('Elgin Marbles', 'Elgin_Marbles'), src.web('Acropolis Museum', 'https://www.theacropolismuseum.gr/en'), src.web('British Museum Collection', 'https://www.britishmuseum.org/collection')]
  },
  {
    id: 'euphronios-krater', type: 'ceramic', name: L('Кратерът на Евфроний', 'Euphronios Krater'), alt: ['Sarpedon Krater'], period: 'classical', year: -515, civ: 'greece', country: 'GR', date: L('ок. 515 г. пр.Хр.', 'c. 515 BC'), origin: L('Атина', 'Athens'),
    found: { place: L('Етруски некропол при Черветери, Италия (незаконни разкопки)', 'Etruscan necropolis near Cerveteri, Italy (illicit digging)'), date: '1971', by: L('Иманяри', 'Looters'), site: null, at: at(12.10, 42.00, 'approx') },
    material: L('Червенофигурна керамика', 'Red-figure pottery'), dim: L('Височина 45,7 см', 'Height 45.7 cm'), weight: null, inv: null, museum: 'cerveteri', custody: 'owned', owner: L('Италианската държава', 'The Italian state'), auth: 'authentic', status: 'established',
    desc: L('Съд за смесване на вино, рисуван от Евфроний: Сънят и Смъртта вдигат тялото на Сарпедон. Купен е от Метрополитън през 1972 г. за около един милион долара с измислена история за произхода.', 'A wine-mixing bowl painted by Euphronios: Sleep and Death lift the body of Sarpedon. The Metropolitan Museum bought it in 1972 for about one million dollars with an invented ownership history.'),
    sig: L('Делото променя правилата: музеите започват да изискват документиран произход преди покупка.', 'The case changed the rules: museums began to demand documented provenance before buying.'), debate: null,
    prov: [['1971', L('Изровен незаконно в Черветери', 'Illegally dug at Cerveteri')], ['1972', L('Продаден на Метрополитън от Робърт Хехт', 'Sold to the Metropolitan Museum by Robert Hecht')], ['2006', L('Споразумение между музея и Италия', 'Agreement between the museum and Italy')], ['2008', L('Върнат в Италия', 'Returned to Italy')]],
    rel: ['parthenon-sculptures', 'cotofenesti-helmet'], tags: ['restitution', 'looted'],
    sources: [src.wiki('Euphronios Krater', 'Euphronios_Krater'), src.book('P. Watson & C. Todeschini, The Medici Conspiracy, PublicAffairs, 2006')]
  },
  {
    id: 'priam-treasure', type: 'treasure', name: L('Съкровището на Приам', 'Priam’s Treasure'), alt: [], period: 'bronze', year: -2400, civ: 'anatolia', country: 'TR', date: L('ок. 2400 г. пр.Хр. (Троя II)', 'c. 2400 BC (Troy II)'), origin: null,
    found: { place: L('Хисарлък, Троя', 'Hisarlik, Troy'), date: '1873', by: L('Хайнрих Шлиман', 'Heinrich Schliemann'), site: 'troy', at: at(26.2389, 39.9575) },
    material: L('Злато, сребро, електрон, бронз', 'Gold, silver, electrum, bronze'), dim: null, weight: null, inv: null, museum: 'pushkin', custody: 'disputed', owner: L('Държи се от Русия; Германия и Турция имат претенции', 'Held by Russia; Germany and Turkey have claims'), auth: 'authentic', status: 'established',
    desc: L('Златни накити и съдове, които Шлиман обявява за съкровището на Омировия цар. Слоят е с над хиляда години по-стар от предполагаемата Троянска война.', 'Gold jewellery and vessels that Schliemann announced as the treasure of Homer’s king. The layer is more than a thousand years older than the supposed Trojan War.'),
    sig: L('Един предмет, три държави с претенции: тайно изнесен от Османската империя, дарен на Берлин, взет от Червената армия през 1945 г.', 'One find, three states with claims: smuggled out of the Ottoman Empire, given to Berlin, taken by the Red Army in 1945.'),
    debate: L('Шлиман променя разказа си за откритието и част от учените смятат, че е събрал предмети от няколко места.', 'Schliemann changed his account of the discovery, and some scholars think he combined finds from several spots.'),
    prov: [['1873', L('Изнесено тайно в Атина', 'Smuggled to Athens')], ['1881', L('Дарено на Берлин', 'Donated to Berlin')], ['1945', L('Откарано в Москва', 'Taken to Moscow')], ['1993', L('Русия признава, че го притежава', 'Russia admits to holding it')]],
    claim: L('Претенции на Германия и Турция', 'Claims by Germany and Turkey'), rel: ['mask-agamemnon', 'varna-gold'], tags: ['gold', 'looted', 'restitution'],
    sources: [src.wiki('Priam’s Treasure', 'Priam%27s_Treasure'), src.unesco('Archaeological Site of Troy', 849)]
  },
  {
    id: 'lycurgus-cup', type: 'technology', name: L('Чашата на Ликург', 'Lycurgus Cup'), alt: [], period: 'classical', year: 320, civ: 'rome', country: null, date: L('IV в.', '4th century AD'), origin: null,
    found: { place: L('Неизвестно', 'Unknown'), date: null, by: null, site: null, at: null },
    material: L('Дихроично стъкло; метален обков от ново време', 'Dichroic glass; modern-period metal mount'), dim: L('Височина ок. 16,5 см', 'Height c. 16.5 cm'), weight: null, inv: '1958,1202.1', museum: 'british-museum', custody: 'owned', owner: L('Попечителите на Британския музей', 'The Trustees of the British Museum'), auth: 'authentic', status: 'established',
    desc: L('Римска стъклена чаша, която е зелена на отразена светлина и рубиненочервена, когато светлината минава през нея. Релефът показва тракийския цар Ликург, оплетен в лоза.', 'A Roman glass cup that is green in reflected light and ruby red when lit from behind. The relief shows the Thracian king Lycurgus trapped in a vine.'),
    sig: L('Ефектът идва от наночастици злато и сребро в стъклото. Майсторите са го постигали по опит, без да познават причината.', 'The effect comes from gold and silver nanoparticles in the glass. The makers achieved it by experience, without knowing the cause.'),
    debate: L('Мястото на откриване и ранната история на чашата не са документирани.', 'The cup’s findspot and early history are undocumented.'),
    prov: [['1845', L('Първо споменаване в печата', 'First mentioned in print')], ['XIX в.|19th c.', L('Придобита от семейство Ротшилд', 'Acquired by the Rothschild family')], ['1958', L('Купена от Британския музей', 'Bought by the British Museum')]],
    rel: ['antikythera-mechanism', 'baghdad-battery'], tags: ['technology', 'thrace'],
    sources: [src.wiki('Lycurgus Cup', 'Lycurgus_Cup'), src.web('British Museum: 1958,1202.1', 'https://www.britishmuseum.org/collection/object/H_1958-1202-1')]
  },
  {
    id: 'roman-dodecahedron', type: 'technology', name: L('Римски додекаедри', 'Roman Dodecahedra'), alt: [], period: 'classical', year: 250, civ: 'rome', country: null, date: L('II–IV в.', '2nd–4th century AD'), origin: L('Северозападните провинции на Римската империя', 'The north-western provinces of the Roman Empire'),
    found: { place: L('Около 130 находки: Великобритания, Франция, Германия, Швейцария и др.; нито една в Италия', 'About 130 finds: Britain, France, Germany, Switzerland and others; none in Italy'), date: '1739', by: L('Първи документиран екземпляр: Астън, Хартфордшър', 'First recorded example: Aston, Hertfordshire'), site: null, at: at(6.96, 50.94, 'region') },
    material: L('Медна сплав', 'Copper alloy'), dim: L('4–11 см', '4–11 cm'), weight: L('35 г – 1 кг', '35 g – 1 kg'), inv: null, museum: null, custody: 'various', owner: L('Много музеи в Европа', 'Many museums across Europe'), auth: 'authentic', status: 'research',
    desc: L('Кухи бронзови тела с дванадесет петоъгълни стени, кръгли отвори с различен размер и топчета по върховете. Никой античен текст не ги споменава.', 'Hollow bronze objects with twelve pentagonal faces, round holes of different sizes and a knob at every corner. No ancient text mentions them.'),
    sig: L('Автентични, многобройни и все още необяснени: рядък случай, в който загадката е в предназначението, а не в произхода.', 'Authentic, numerous and still unexplained: a rare case in which the riddle is purpose, not origin.'),
    debate: L('Публикувани са над 50 хипотези: измервателен уред, свещник, предмет за гадаене, пробна работа на майстор. Нито една не е потвърдена.', 'More than 50 hypotheses are in print: a measuring device, a candle holder, a divination object, a craftsman’s test piece. None is confirmed.'),
    prov: [['1739', L('Представен пред Дружеството на антикварите в Лондон', 'Presented to the Society of Antiquaries of London')], ['2023', L('Отлично запазен екземпляр е разкопан в Нортън Дисни, Линкълншър', 'A superbly preserved example is excavated at Norton Disney, Lincolnshire')]],
    rel: ['antikythera-mechanism', 'lycurgus-cup'], tags: ['unexplained', 'technology'],
    sources: [src.wiki('Roman dodecahedron', 'Roman_dodecahedron'), src.web('Norton Disney History and Archaeology Group', 'https://nortondisneyhag.org/')]
  }
]
