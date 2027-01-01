import { L, at, src } from '../helpers.js'

export default [
  {
    id: 'rosetta-stone', type: 'inscription', name: L('Розетският камък', 'Rosetta Stone'), alt: [], period: 'classical', year: -196, civ: 'egypt', country: 'EG', date: L('196 г. пр.Хр.', '196 BC'), origin: L('Мемфиски указ; първоначално вероятно в храм в Саис', 'Memphis decree; originally probably in a temple at Sais'),
    found: { place: L('Форт Жулиен, Рашид (Розета)', 'Fort Julien, Rashid (Rosetta)'), date: '1799-07', by: L('Пиер-Франсоа Бушар', 'Pierre-François Bouchard'), site: null, at: at(30.39, 31.46, 'approx') },
    material: L('Гранодиорит', 'Granodiorite'), dim: L('112,3 × 75,7 × 28,4 см', '112.3 × 75.7 × 28.4 cm'), weight: L('ок. 760 кг', 'c. 760 kg'), inv: 'EA24', museum: 'british-museum', custody: 'claim', owner: L('Попечителите на Британския музей', 'The Trustees of the British Museum'), auth: 'authentic', status: 'established',
    desc: L('Жречески указ в чест на Птолемей V, написан с йероглифи, демотично писмо и гръцки. Гръцкият текст отваря пътя към разчитането на египетския.', 'A priestly decree honouring Ptolemy V, written in hieroglyphs, demotic and Greek. The Greek text opened the way to reading Egyptian.'),
    sig: L('Томас Янг разпознава царски имена, а Жан-Франсоа Шамполион обявява ключа към системата през 1822 г.', 'Thomas Young recognised royal names, and Jean-François Champollion announced the key to the system in 1822.'), debate: null,
    prov: [['1799', L('Открит от френски войници', 'Found by French soldiers')], ['1801', L('Предаден на британците с Александрийската капитулация', 'Surrendered to the British by the Capitulation of Alexandria')], ['1802', L('Британски музей', 'British Museum')]],
    claim: L('Египетски учени и бивши министри искат връщане; официалните позиции варират', 'Egyptian scholars and former ministers call for its return; official positions vary'), rel: ['nefertiti-bust', 'hammurabi'], tags: ['writing', 'restitution'],
    sources: [src.wiki('Rosetta Stone', 'Rosetta_Stone'), src.web('British Museum: EA24', 'https://www.britishmuseum.org/collection/object/Y_EA24')]
  },
  {
    id: 'tutankhamun-mask', type: 'mask', name: L('Маската на Тутанкамон', 'Mask of Tutankhamun'), alt: [], period: 'bronze', year: -1323, civ: 'egypt', country: 'EG', date: L('ок. 1323 г. пр.Хр.', 'c. 1323 BC'), origin: null,
    found: { place: L('Гробница KV62, Долината на царете', 'Tomb KV62, Valley of the Kings'), date: '1925-10-28', by: L('Хауърд Картър', 'Howard Carter'), site: 'valley-kings', at: at(32.6014, 25.7402) },
    material: L('Злато, лапис лазули, карнеол, обсидиан, тюркоаз, стъкло', 'Gold, lapis lazuli, carnelian, obsidian, turquoise, glass'), dim: L('54 × 39,3 × 49 см', '54 × 39.3 × 49 cm'), weight: L('10,23 кг', '10.23 kg'), inv: 'JE 60672', museum: 'gem', custody: 'owned', owner: L('Египетската държава', 'The Egyptian state'), auth: 'authentic', status: 'established',
    desc: L('Маската покрива главата и раменете на мумията. На гърба е гравирано заклинание от Книгата на мъртвите.', 'The mask covered the head and shoulders of the mummy. A spell from the Book of the Dead is engraved on its back.'),
    sig: L('Най-известният предмет от единствената почти непокътната царска гробница от Новото царство.', 'The most famous object from the only nearly intact royal tomb of the New Kingdom.'),
    debate: L('Никълъс Рийвс смята, че маската е преработена от образ на Нефернеферуатен. Реставраторът Кристиан Екман не намира следи от различна сплав или поправен картуш.', 'Nicholas Reeves argues that the mask was reworked from one made for Neferneferuaten. The conservator Christian Eckmann found no trace of a different alloy or an altered cartouche.'),
    prov: [['1925', L('Разкрита от Картър', 'Uncovered by Carter')], ['1925-12', L('Египетски музей, площад „Тахрир“', 'Egyptian Museum, Tahrir Square')], ['2014–2015', L('Брадата се отчупва, залепена е с епоксид и после реставрирана правилно', 'The beard comes off, is glued with epoxy and later properly restored')], ['днес|today', L('Голям египетски музей, Гиза', 'Grand Egyptian Museum, Giza')]],
    rel: ['nefertiti-bust', 'mask-agamemnon'], tags: ['gold', 'burial', 'egypt'],
    sources: [src.wiki('Mask of Tutankhamun', 'Mask_of_Tutankhamun'), src.web('Griffith Institute: Tutankhamun, Anatomy of an Excavation', 'http://www.griffith.ox.ac.uk/discoveringTut/')]
  },
  {
    id: 'nefertiti-bust', type: 'sculpture', name: L('Бюстът на Нефертити', 'Bust of Nefertiti'), alt: [], period: 'bronze', year: -1345, civ: 'egypt', country: 'EG', date: L('ок. 1345 г. пр.Хр.', 'c. 1345 BC'), origin: L('Работилницата на Тутмос, Амарна', 'Workshop of Thutmose, Amarna'),
    found: { place: L('Тел ел-Амарна', 'Tell el-Amarna'), date: '1912-12-06', by: L('Лудвиг Борхарт, Германско ориенталско дружество', 'Ludwig Borchardt, German Oriental Society'), site: null, at: at(30.90, 27.645, 'approx') },
    material: L('Варовик и рисувана мазилка', 'Limestone and painted stucco'), dim: L('Височина ок. 49 см', 'Height c. 49 cm'), weight: L('ок. 20 кг', 'c. 20 kg'), inv: 'ÄM 21300', museum: 'neues', custody: 'claim', owner: L('Фондация „Пруско културно наследство“', 'Prussian Cultural Heritage Foundation'), auth: 'authentic', status: 'established',
    desc: L('Ателиеен модел на царица Нефертити. Томография показва под мазилката изваяно от варовик лице с по-реалистични черти.', 'A studio model of Queen Nefertiti. CT scanning shows a limestone face with more realistic features beneath the stucco.'),
    sig: L('Икона на древното изкуство и случай за това как се дели една находка: бюстът заминава за Берлин при подялбата през 1913 г.', 'An icon of ancient art and a case study in how finds were divided: the bust went to Berlin in the partage of 1913.'),
    debate: L('Спори се доколко инспекторът на подялбата е бил наясно с качеството на бюста. Теорията, че е фалшификат, е опровергана от анализите на пигментите.', 'It is debated how far the inspector at the division was aware of the bust’s quality. The theory that it is a forgery is contradicted by pigment analysis.'),
    prov: [['1912', L('Намерен в ателието на Тутмос', 'Found in the workshop of Thutmose')], ['1913', L('Отива в Берлин при подялбата на находките', 'Goes to Berlin in the division of finds')], ['1924', L('Показан публично; Египет иска връщане', 'Shown publicly; Egypt asks for its return')], ['2009', L('Нов музей, Берлин', 'Neues Museum, Berlin')]],
    claim: L('Искания за връщане от Египет', 'Requests for return from Egypt'), rel: ['tutankhamun-mask', 'rosetta-stone'], tags: ['restitution', 'egypt'],
    sources: [src.wiki('Nefertiti Bust', 'Nefertiti_Bust'), src.web('Neues Museum, Staatliche Museen zu Berlin', 'https://www.smb.museum/en/museums-institutions/neues-museum/home/')]
  },
  {
    id: 'hammurabi', type: 'inscription', name: L('Законите на Хамурапи', 'Code of Hammurabi'), alt: [], period: 'bronze', year: -1750, civ: 'mesopotamia', country: 'IQ', date: L('ок. 1755–1750 г. пр.Хр.', 'c. 1755–1750 BC'), origin: L('Вавилония, вероятно Сипар', 'Babylonia, probably Sippar'),
    found: { place: L('Суза, Иран', 'Susa, Iran'), date: '1901–1902', by: L('Експедицията на Жак дьо Морган', 'Expedition of Jacques de Morgan'), site: null, at: at(48.257, 32.189) },
    material: L('Базалт', 'Basalt'), dim: L('Височина 2,25 м', 'Height 2.25 m'), weight: null, inv: 'Sb 8', museum: 'louvre', custody: 'owned', owner: L('Френската държава', 'The French state'), auth: 'authentic', status: 'established',
    desc: L('Каменна стела с близо 300 закона на акадски език. Най-отгоре царят стои пред бога на правосъдието Шамаш.', 'A stone stele with nearly 300 laws in Akkadian. At the top the king stands before Shamash, god of justice.'),
    sig: L('Най-дългият запазен правен текст от древния Близък изток. Открит е в Иран, защото еламският цар го отнася като плячка.', 'The longest surviving legal text of the ancient Near East. It was found in Iran because an Elamite king carried it off as loot.'), debate: null,
    prov: [['XII в. пр.Хр.|12th c. BC', L('Отнесен в Суза от Шутрук-Нахунте', 'Taken to Susa by Shutruk-Nakhunte')], ['1902', L('Лувър', 'Louvre')]],
    rel: ['rosetta-stone', 'standard-of-ur', 'babylonian-map'], tags: ['writing'],
    sources: [src.wiki('Code of Hammurabi', 'Code_of_Hammurabi'), src.web('Louvre Collections', 'https://collections.louvre.fr/en/')]
  },
  {
    id: 'standard-of-ur', type: 'mosaic', name: L('Щандартът от Ур', 'Standard of Ur'), alt: [], period: 'bronze', year: -2500, civ: 'mesopotamia', country: 'IQ', date: L('ок. 2500 г. пр.Хр.', 'c. 2500 BC'), origin: L('Ур', 'Ur'),
    found: { place: L('Царски некропол, Ур, гроб PG 779', 'Royal Cemetery, Ur, grave PG 779'), date: '1927–1928', by: L('Ленард Ули', 'Leonard Woolley'), site: null, at: at(46.103, 30.963) },
    material: L('Раковина, червен варовик, лапис лазули, битум', 'Shell, red limestone, lapis lazuli, bitumen'), dim: L('21,7 × 50,4 см', '21.7 × 50.4 cm'), weight: null, inv: '121201', museum: 'british-museum', custody: 'owned', owner: L('Попечителите на Британския музей', 'The Trustees of the British Museum'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Инкрустирана кутия с две страни: „Война“ с колесници и пленници и „Мир“ с пир и музиканти.', 'An inlaid box with two sides: “War”, with wagons and captives, and “Peace”, with a banquet and musicians.'),
    sig: L('Едно от най-ранните подробни изображения на шумерско общество.', 'One of the earliest detailed pictures of Sumerian society.'),
    debate: L('Ули го смята за бойно знаме; според други е резонатор на музикален инструмент. Предназначението не е известно.', 'Woolley thought it a battle standard; others see the sound box of an instrument. Its purpose is unknown.'),
    prov: [['1927–1928', L('Разкопан от съвместна експедиция', 'Excavated by a joint expedition')], ['1928', L('Отива в Лондон при подялбата', 'Goes to London in the division of finds')]],
    rel: ['hammurabi', 'ishtar-gate', 'babylonian-map'], tags: ['burial'],
    sources: [src.wiki('Standard of Ur', 'Standard_of_Ur'), src.web('British Museum: 121201', 'https://www.britishmuseum.org/collection/object/W_1928-1010-3')]
  },
  {
    id: 'ishtar-gate', type: 'architecture', name: L('Портата на Ищар', 'Ishtar Gate'), alt: [], period: 'iron', year: -575, civ: 'mesopotamia', country: 'IQ', date: L('ок. 575 г. пр.Хр.', 'c. 575 BC'), origin: L('Вавилон', 'Babylon'),
    found: { place: L('Вавилон, Ирак', 'Babylon, Iraq'), date: '1899–1917', by: L('Роберт Колдевай', 'Robert Koldewey'), site: null, at: at(44.4225, 32.5436) },
    material: L('Глазирани тухли', 'Glazed brick'), dim: L('Реконструкция на малката порта: ок. 14 м', 'Reconstruction of the smaller gate: c. 14 m'), weight: null, inv: null, museum: 'pergamon', custody: 'owned', owner: L('Фондация „Пруско културно наследство“', 'Prussian Cultural Heritage Foundation'), auth: 'authentic', status: 'established',
    desc: L('Осмата порта на Вавилон, построена от Навуходоносор II, с редове от дракони и бикове върху син фон. В Берлин е сглобена от оригинални фрагменти и съвременни тухли.', 'The eighth gate of Babylon, built by Nebuchadnezzar II, with rows of dragons and bulls on blue. In Berlin it is assembled from original fragments and modern bricks.'),
    sig: L('Показва как реконструкцията може да бъде едновременно автентична и нова.', 'Shows how a reconstruction can be authentic and modern at once.'), debate: null,
    prov: [['1899–1917', L('Разкопки на Колдевай', 'Koldewey’s excavations')], ['1930', L('Реконструирана в Берлин', 'Reconstructed in Berlin')], ['2023', L('Музеят затваря за ремонт; южното крило с портата се очаква към 2037 г.', 'The museum closes for renovation; the south wing with the gate is expected around 2037')]],
    rel: ['babylonian-map', 'hammurabi'], tags: [],
    sources: [src.wiki('Ishtar Gate', 'Ishtar_Gate'), src.unesco('Babylon', 278), src.web('Pergamonmuseum: renovation', 'https://www.smb.museum/en/museums-institutions/pergamonmuseum/about-us/profile/')]
  },
  {
    id: 'babylonian-map', type: 'map', name: L('Вавилонската карта на света', 'Babylonian Map of the World'), alt: ['Imago Mundi'], period: 'iron', year: -600, civ: 'mesopotamia', country: 'IQ', date: L('VII–VI в. пр.Хр.', '7th–6th century BC'), origin: null,
    found: { place: L('Сипар, Ирак', 'Sippar, Iraq'), date: '1882', by: L('Ормузд Расам', 'Hormuzd Rassam'), site: null, at: at(44.25, 33.06, 'approx') },
    material: L('Глина', 'Clay'), dim: L('12,2 × 8,2 см', '12.2 × 8.2 cm'), weight: null, inv: 'BM 92687', museum: 'british-museum', custody: 'owned', owner: L('Попечителите на Британския музей', 'The Trustees of the British Museum'), auth: 'authentic', status: 'established',
    desc: L('Най-старата позната карта, която опитва да покаже целия свят: Вавилон и Ефрат в средата, кръгла „горчива река“ наоколо и триъгълни далечни земи.', 'The oldest known map that tries to show the whole world: Babylon and the Euphrates in the centre, a circular “bitter river” around them and triangular far regions.'),
    sig: L('Картата не показва разстояния, а идея за света.', 'It maps not distance but an idea of the world.'), debate: null,
    prov: [['1882', L('Придобита от Британския музей', 'Acquired by the British Museum')]], rel: ['piri-reis', 'hammurabi'], tags: ['maps', 'writing'],
    sources: [src.wiki('Babylonian Map of the World', 'Babylonian_Map_of_the_World'), src.web('British Museum Collection', 'https://www.britishmuseum.org/collection')]
  },
  {
    id: 'baghdad-battery', type: 'technology', name: L('„Багдадската батерия“', '“Baghdad Battery”'), alt: [], period: 'classical', year: 200, civ: 'persia', country: 'IQ', date: L('Партска или сасанидска епоха; датировката е несигурна', 'Parthian or Sasanian period; the date is uncertain'), origin: null,
    found: { place: L('Хуют Рабу, край Багдад', 'Khujut Rabu, near Baghdad'), date: '1936', by: L('Иракската служба по старините; описана от Вилхелм Кьониг', 'Iraqi antiquities service; described by Wilhelm König'), site: null, at: at(44.58, 33.10, 'approx') },
    material: L('Глинен съд, меден цилиндър, желязна пръчка, битум', 'Clay jar, copper cylinder, iron rod, bitumen'), dim: L('Височина ок. 14 см', 'Height c. 14 cm'), weight: null, inv: null, museum: 'iraq-museum', custody: 'unknown', owner: L('Иракската държава', 'The Iraqi state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Малък съд с меден цилиндър и желязна пръчка. Кьониг предполага, че е галваничен елемент. Съвременни копия с оцет дават слаб ток, но това доказва само, че е възможно, не и че е било целта.', 'A small jar with a copper cylinder and an iron rod. König suggested a galvanic cell. Modern copies filled with vinegar give a weak current, which proves possibility, not purpose.'),
    sig: L('Учебен пример как съвременна аналогия може да замести археологически контекст.', 'A textbook case of modern analogy standing in for archaeological context.'),
    debate: L('Археолозите посочват, че няма проводници, изводи или позлатени с ток предмети. Подобни съдове са служили за съхранение на свещени свитъци.', 'Archaeologists note the absence of wires, terminals or electroplated objects. Similar vessels were used to store sacred scrolls.'),
    prov: [['1936', L('Иракски музей', 'Iraq Museum')], ['2003', L('Музеят е разграбен; местонахождението след това не е потвърдено в източниците, които използваме', 'The museum is looted; the whereabouts afterwards are not confirmed in the sources we use')]],
    rel: ['roman-dodecahedron', 'antikythera-mechanism'], tags: ['technology', 'unexplained'],
    sources: [src.wiki('Baghdad Battery', 'Baghdad_Battery'), src.book('P. T. Keyser, “The Purpose of the Parthian Galvanic Cells”, Journal of Near Eastern Studies 52 (1993)')]
  },
  {
    id: 'isaiah-scroll', type: 'manuscript', name: L('Големият свитък на Исая', 'Great Isaiah Scroll'), alt: ['1QIsaᵃ'], period: 'classical', year: -125, civ: 'judaea', country: null, date: L('ок. 125 г. пр.Хр.', 'c. 125 BC'), origin: null,
    found: { place: L('Пещера 1, Кумран, Западен бряг', 'Cave 1, Qumran, West Bank'), date: '1947', by: L('Бедуински пастири от племето таамире', 'Bedouin shepherds of the Ta‘amireh tribe'), site: 'qumran', at: at(35.46, 31.74, 'approx') },
    material: L('Пергамент', 'Parchment'), dim: L('Дължина 7,34 м, 54 колони', 'Length 7.34 m, 54 columns'), weight: null, inv: '1QIsaᵃ', museum: 'israel-museum', custody: 'owned', owner: L('Музеят на Израел; собствеността върху част от кумранските находки е предмет на политически спорове', 'The Israel Museum; ownership of part of the Qumran finds is politically disputed'), auth: 'authentic', status: 'established',
    desc: L('Единственият почти пълен библейски свитък от Мъртво море, с около хиляда години по-стар от средновековните ръкописи, познати преди него.', 'The only nearly complete biblical scroll from the Dead Sea, about a thousand years older than the medieval manuscripts known before it.'),
    sig: L('Позволява да се измери колко точно е преписван един текст в продължение на хилядолетие.', 'Lets us measure how faithfully a text was copied across a millennium.'),
    debate: L('Спори се кой е съхранявал свитъците: общност на есеи в Кумран или бежанци от Йерусалим.', 'It is debated who deposited the scrolls: an Essene community at Qumran or refugees from Jerusalem.'),
    prov: [['1947', L('Намерен и продаден чрез търговци във Витлеем', 'Found and sold through dealers in Bethlehem')], ['1954', L('Купен за Израел чрез Игаел Ядин в САЩ', 'Bought for Israel through Yigael Yadin in the USA')], ['1965', L('Храмът на книгата, Йерусалим', 'Shrine of the Book, Jerusalem')]],
    rel: ['voynich-manuscript', 'rosetta-stone'], tags: ['writing'],
    sources: [src.wiki('Isaiah Scroll', 'Isaiah_Scroll'), src.web('The Digital Dead Sea Scrolls, Israel Museum', 'http://dss.collections.imj.org.il/')]
  },
  {
    id: 'piri-reis', type: 'map', name: L('Картата на Пири Рейс', 'Piri Reis Map'), alt: [], period: 'earlymodern', year: 1513, civ: 'ottoman', country: 'TR', date: L('1513 г.', '1513'), origin: L('Гелиболу', 'Gallipoli'),
    found: { place: L('Дворецът Топкапъ, Истанбул', 'Topkapı Palace, Istanbul'), date: '1929', by: L('Густав Адолф Дайсман', 'Gustav Adolf Deissmann'), site: null, at: at(28.9834, 41.0115) },
    material: L('Газелова кожа, пергамент', 'Gazelle-skin parchment'), dim: L('ок. 90 × 63 см', 'c. 90 × 63 cm'), weight: null, inv: null, museum: 'topkapi', custody: 'owned', owner: L('Турската държава', 'The Turkish state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Оцеляла част от морска карта на османския адмирал Пири Рейс с бреговете на Африка, Иберия и Южна Америка. Бележките в полето казват, че е съставена по двадесетина източника, включително карта на Колумб.', 'A surviving part of a sea chart by the Ottoman admiral Piri Reis showing the coasts of Africa, Iberia and South America. Its notes say it was compiled from about twenty sources, including a map by Columbus.'),
    sig: L('Един от най-ранните запазени образи на Америка и следа от изгубена карта на Колумб.', 'One of the earliest surviving images of America and a trace of a lost Columbus map.'),
    debate: L('Популярни книги твърдят, че показва Антарктида без лед. Историците на картографията отхвърлят това: южният бряг е огънат, за да се побере върху кожата.', 'Popular books claim it shows an ice-free Antarctica. Historians of cartography reject this: the southern coast is bent to fit the skin.'),
    prov: [['1517', L('Поднесена на султан Селим I', 'Presented to Sultan Selim I')], ['1929', L('Преоткрита', 'Rediscovered')]],
    rel: ['babylonian-map', 'voynich-manuscript'], tags: ['maps'],
    sources: [src.wiki('Piri Reis map', 'Piri_Reis_map'), src.book('G. McIntosh, The Piri Reis Map of 1513, University of Georgia Press, 2000')]
  }
]
