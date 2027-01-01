import { L, at, src } from '../helpers.js'
const BM = L('Попечителите на Британския музей', 'The Trustees of the British Museum')

export default [
  {
    id: 'terracotta-warriors', type: 'statue', name: L('Теракотени воини', 'Terracotta Warriors'), alt: ['兵马俑'], period: 'classical', year: -210, civ: 'china', country: 'CN', date: L('ок. 210 г. пр.Хр.', 'c. 210 BC'), origin: L('Сиен', 'Xi’an'),
    found: { place: L('Линтун, край Сиен', 'Lintong, near Xi’an'), date: '1974-03', by: L('Селяни, които копаят кладенец, сред тях Ян Джъфа', 'Farmers digging a well, among them Yang Zhifa'), site: 'mausoleum-qin', at: at(109.273, 34.384) },
    material: L('Теракота, първоначално боядисана', 'Terracotta, originally painted'), dim: L('Фигурите са високи ок. 1,75–2 м', 'Figures are c. 1.75–2 m tall'), weight: null, inv: null, museum: 'xian', custody: 'owned', owner: L('Китайската държава', 'The Chinese state'), auth: 'authentic', status: 'established',
    desc: L('Подземна войска за отвъдния свят на Цин Шъхуан: хиляди войници, коне и колесници. Телата са сглобявани от модули, а лицата са довършвани на ръка.', 'An underground army for the afterlife of Qin Shi Huang: thousands of soldiers, horses and chariots. Bodies were assembled from modules and faces finished by hand.'),
    sig: L('Производство в индустриален мащаб две хилядолетия преди индустрията. Самата гробница на императора остава неразкопана.', 'Production on an industrial scale two millennia before industry. The emperor’s tomb itself remains unexcavated.'), debate: null,
    prov: [['1974', L('Открити случайно', 'Found by chance')], ['1979', L('Музеят отваря врати', 'The museum opens')]], rel: ['sanxingdui-mask'], tags: ['burial'],
    sources: [src.wiki('Terracotta Army', 'Terracotta_Army'), src.unesco('Mausoleum of the First Qin Emperor', 441)]
  },
  {
    id: 'sanxingdui-mask', type: 'mask', name: L('Маските от Сансиндуей', 'Sanxingdui Masks'), alt: ['三星堆'], period: 'bronze', year: -1150, civ: 'china', country: 'CN', date: L('ок. 1200–1000 г. пр.Хр.', 'c. 1200–1000 BC'), origin: L('Съчуан', 'Sichuan'),
    found: { place: L('Сансиндуей, Гуанхан', 'Sanxingdui, Guanghan'), date: '1986', by: L('Археолози от Съчуан; нови ями от 2019 г. насам', 'Sichuan archaeologists; new pits since 2019'), site: 'sanxingdui', at: at(104.20, 30.99) },
    material: L('Бронз и златен лист', 'Bronze and gold foil'), dim: L('Най-голямата маска: ок. 66 × 138 см', 'Largest mask: c. 66 × 138 cm'), weight: null, inv: null, museum: 'sanxingdui', custody: 'owned', owner: L('Китайската държава', 'The Chinese state'), auth: 'authentic', status: 'research',
    desc: L('Бронзови лица с изпъкнали очи и огромни уши, нарочно счупени, изгорени и заровени в ями. Китайските летописи не описват нищо подобно.', 'Bronze faces with protruding eyes and huge ears, deliberately broken, burnt and buried in pits. Chinese chronicles describe nothing like them.'),
    sig: L('Доказват, че бронзовата епоха в Китай е имала повече от един център.', 'They prove that Bronze Age China had more than one centre.'),
    debate: L('Не е ясно защо предметите са унищожени и заровени, нито защо градът е изоставен. Писменост не е открита.', 'It is unclear why the objects were destroyed and buried, or why the city was abandoned. No writing has been found.'),
    prov: [['1986', L('Ями 1 и 2', 'Pits 1 and 2')], ['2019–2022', L('Ями 3–8', 'Pits 3–8')]], rel: ['terracotta-warriors', 'tutankhamun-mask'], tags: ['unexplained', 'gold'],
    sources: [src.wiki('Sanxingdui', 'Sanxingdui')]
  },
  {
    id: 'dogu', type: 'sculpture', name: L('Догу „с очила“', 'Shakōki-dogū'), alt: ['遮光器土偶'], period: 'neolithic', year: -800, civ: 'japan', country: 'JP', date: L('Финален Джомон, ок. 1000–400 г. пр.Хр.', 'Final Jōmon, c. 1000–400 BC'), origin: L('Североизточен Хоншу', 'North-eastern Honshu'),
    found: { place: L('Префектура Мияги (екземплярът на снимката)', 'Miyagi Prefecture (the example pictured)'), date: null, by: null, site: null, at: at(141.0, 38.6, 'region') },
    material: L('Глина', 'Clay'), dim: null, weight: null, inv: null, museum: 'tokyo', custody: 'owned', owner: L('Японската държава', 'The Japanese state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Кухи глинени фигури с големи очи, които приличат на снежни очила на инуитите, откъдето идва и японското им име. Много са намерени нарочно счупени.', 'Hollow clay figures with large eyes that resemble Inuit snow goggles, hence their Japanese name. Many were found deliberately broken.'),
    sig: L('Върхово постижение на култура на ловци и събирачи с една от най-старите керамики в света.', 'A high point of a hunter-gatherer culture with some of the oldest pottery in the world.'),
    debate: L('Обредни фигури за здраве и раждане е най-разпространеното обяснение. Популярната идея за „космонавти“ няма археологическа опора.', 'Ritual figures for health and childbirth is the most common reading. The popular “astronaut” idea has no archaeological support.'),
    prov: [['днес|today', L('Национален музей в Токио', 'Tokyo National Museum')]], rel: ['venus-willendorf', 'quimbaya-airplanes'], tags: ['unexplained'],
    sources: [src.wiki('Dogū', 'Dog%C5%AB'), src.web('Tokyo National Museum', 'https://www.tnm.jp/?lang=en'), src.unesco('Jomon Prehistoric Sites in Northern Japan', 1632)]
  },
  {
    id: 'dancing-girl', type: 'sculpture', name: L('Танцьорката от Мохенджо-даро', 'Dancing Girl of Mohenjo-daro'), alt: [], period: 'bronze', year: -2400, civ: 'indus', country: 'PK', date: L('ок. 2500–2000 г. пр.Хр.', 'c. 2500–2000 BC'), origin: L('Мохенджо-даро', 'Mohenjo-daro'),
    found: { place: L('Мохенджо-даро, Синд', 'Mohenjo-daro, Sindh'), date: '1926', by: L('Археологическа служба на Индия, Ърнест Маккей', 'Archaeological Survey of India, Ernest Mackay'), site: 'mohenjo-daro', at: at(68.138, 27.329) },
    material: L('Бронз, леене по изгубен восък', 'Bronze, lost-wax casting'), dim: L('Височина 10,5 см', 'Height 10.5 cm'), weight: null, inv: null, museum: 'nm-delhi', custody: 'claim', owner: L('Индийската държава', 'The Indian state'), auth: 'authentic', status: 'established',
    desc: L('Малка фигура на момиче с ръка на кръста и гривни по цялата лява ръка. Името ѝ е дадено от археолозите; нищо не доказва, че танцува.', 'A small figure of a girl with a hand on her hip and bangles up her whole left arm. Archaeologists gave her the name; nothing proves that she is dancing.'),
    sig: L('Майсторско леене по изгубен восък в Долината на Инд преди повече от четири хилядолетия.', 'Masterly lost-wax casting in the Indus Valley more than four millennia ago.'), debate: null,
    prov: [['1926', L('Разкопана', 'Excavated')], ['1947', L('Остава в Делхи след подялбата на Индия', 'Remains in Delhi after Partition')]], claim: L('В Пакистан има призиви за връщане', 'There are calls in Pakistan for its return'), rel: ['venus-willendorf'], tags: ['restitution'],
    sources: [src.wiki('Dancing Girl', 'Dancing_Girl_(prehistoric_sculpture)'), src.unesco('Archaeological Ruins at Moenjodaro', 138)]
  },
  {
    id: 'sun-stone', type: 'relief', name: L('Слънчевият камък', 'Sun Stone'), alt: ['Piedra del Sol'], period: 'medieval', year: 1510, civ: 'aztec', country: 'MX', date: L('Вероятно 1502–1520 г.', 'Probably AD 1502–1520'), origin: L('Теночтитлан', 'Tenochtitlan'),
    found: { place: L('Площад „Сокало“, град Мексико', 'Zócalo square, Mexico City'), date: '1790-12-17', by: L('Работници при ремонт на площада', 'Workers repairing the square'), site: null, at: at(-99.1332, 19.4326) },
    material: L('Базалт', 'Basalt'), dim: L('Диаметър ок. 3,6 м', 'Diameter c. 3.6 m'), weight: L('ок. 24 тона', 'c. 24 tonnes'), inv: null, museum: 'anthropology-mexico', custody: 'owned', owner: L('Мексиканската държава', 'The Mexican state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Монументален диск с лице в средата, обградено от четирите предишни „слънца“ и двадесетте знака на дните.', 'A monumental disc with a face in the centre, surrounded by the four previous “suns” and the twenty day signs.'),
    sig: L('Космология, изсечена в камък. Не е календар, с който се смятат дни, въпреки популярното му име.', 'Cosmology cut in stone. Despite its popular name it is not a calendar for counting days.'),
    debate: L('Лицето в центъра се тълкува като слънчевия бог Тонатиу или земното чудовище Тлалтекутли.', 'The central face is read as the sun god Tonatiuh or the earth monster Tlaltecuhtli.'),
    prov: [['след 1521|after 1521', L('Заровен от испанците', 'Buried by the Spanish')], ['1790', L('Преоткрит; вграден в катедралата', 'Rediscovered; set into the cathedral')], ['1964', L('Национален музей по антропология', 'National Museum of Anthropology')]],
    rel: ['nebra-sky-disc', 'olmec-head'], tags: ['astronomy'],
    sources: [src.wiki('Aztec sun stone', 'Aztec_sun_stone'), src.web('Museo Nacional de Antropología', 'https://www.mna.inah.gob.mx/')]
  },
  {
    id: 'olmec-head', type: 'sculpture', name: L('Колосална глава на олмеките', 'Olmec Colossal Head'), alt: ['San Lorenzo Monument 1'], period: 'bronze', year: -1100, civ: 'olmec', country: 'MX', date: L('ок. 1200–900 г. пр.Хр.', 'c. 1200–900 BC'), origin: L('Сан Лоренсо Теночтитлан', 'San Lorenzo Tenochtitlán'),
    found: { place: L('Сан Лоренсо, Веракрус', 'San Lorenzo, Veracruz'), date: '1945', by: L('Матю Стърлинг', 'Matthew Stirling'), site: null, at: at(-94.76, 17.75, 'approx') },
    material: L('Базалт', 'Basalt'), dim: L('Височина ок. 2,85 м', 'Height c. 2.85 m'), weight: L('ок. 25 тона', 'c. 25 tonnes'), inv: null, museum: 'xalapa', custody: 'owned', owner: L('Мексиканската държава', 'The Mexican state'), auth: 'authentic', status: 'established',
    desc: L('Една от седемнадесетте известни глави. Камъкът е пренесен от планините Тустла, на десетки километри, без колела и товарни животни.', 'One of seventeen known heads. The stone was moved from the Tuxtla mountains, tens of kilometres away, without wheels or draught animals.'),
    sig: L('Портрети на владетели от първата голяма култура на Мезоамерика.', 'Portraits of rulers from the first great culture of Mesoamerica.'), debate: null,
    prov: [['1945', L('Документирана от Стърлинг', 'Documented by Stirling')], ['днес|today', L('Музей по антропология, Халапа', 'Museum of Anthropology, Xalapa')]], rel: ['sun-stone', 'hoa-hakananaia'], tags: [],
    sources: [src.wiki('Olmec colossal heads', 'Olmec_colossal_heads')]
  },
  {
    id: 'quimbaya-airplanes', type: 'jewellery', name: L('„Златните самолети“ на Колумбия', '“Golden Airplanes” of Colombia'), alt: ['Quimbaya airplanes'], period: 'medieval', year: 800, civ: 'andean', country: 'CO', date: L('ок. 300–1000 г.; датировката на отделните фигури е приблизителна', 'c. AD 300–1000; individual dates are approximate'), origin: L('Региони Толима и Кимбая', 'Tolima and Quimbaya regions'),
    found: { place: L('Долината на Магдалена; точните места често са неизвестни', 'Magdalena valley; exact findspots are often unknown'), date: null, by: null, site: null, at: at(-75.2, 4.4, 'region') },
    material: L('Злато и тумбага', 'Gold and tumbaga'), dim: L('Обикновено 5–7 см', 'Usually 5–7 cm'), weight: null, inv: null, museum: 'museo-oro', custody: 'owned', owner: L('Банко де ла Република, Колумбия', 'Banco de la República, Colombia'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Малки висулки с крила и опашка. Предметите са истински и стоят във витрини сред стотици стилизирани риби, птици и насекоми.', 'Small pendants with wings and a tail. The objects are genuine and stand in showcases among hundreds of stylised fish, birds and insects.'),
    sig: L('Майсторско златарство и пример как един предмет изглежда загадъчен, когато го извадиш от серията му.', 'Superb goldwork, and an example of how an object looks mysterious once it is taken out of its series.'),
    debate: L('Клаус Дона и други автори виждат летателни машини. Археолозите ги сравняват с крилати риби и сомове от същата култура.', 'Klaus Dona and other authors see flying machines. Archaeologists compare them with winged fish and catfish from the same culture.'),
    prov: [['днес|today', L('Музей на златото, Богота', 'Gold Museum, Bogotá')]], rel: ['ica-stones', 'dogu', 'crystal-skull'], tags: ['gold', 'dona'],
    sources: [src.wiki('Quimbaya artifacts', 'Quimbaya_artifacts'), src.web('Museo del Oro, Bogotá', 'https://www.banrepcultural.org/bogota/museo-del-oro')]
  },
  {
    id: 'ica-stones', type: 'forgery', name: L('Камъните от Ика', 'Ica Stones'), alt: [], period: 'modern', year: 1965, civ: null, country: 'PE', date: L('XX в.', '20th century'), origin: L('Провинция Ика', 'Ica Province'),
    found: { place: L('Ика, Перу; документирани места на откриване няма', 'Ica, Peru; there are no documented findspots'), date: '1960-те|1960s', by: L('Разпространени от селянина Басилио Учуя и д-р Хавиер Кабрера', 'Spread by the farmer Basilio Uchuya and Dr Javier Cabrera'), site: null, at: at(-75.73, -14.07, 'region') },
    material: L('Андезит', 'Andesite'), dim: null, weight: null, inv: null, museum: null, custody: 'private', owner: L('Частни колекции, най-вече бившата сбирка на Кабрера', 'Private collections, chiefly the former Cabrera collection'), auth: 'modern', status: 'unverified',
    desc: L('Хиляди камъни с гравирани хора, динозаври, операции на сърце и телескопи. Учуя признава и демонстрира, че ги гравира по картинки от списания.', 'Thousands of stones engraved with people, dinosaurs, heart surgery and telescopes. Uchuya admitted and demonstrated that he engraved them from pictures in magazines.'),
    sig: L('Отличен учебен случай: без контекст, без патина в жлебовете и с анахронизми във всяка сцена.', 'An excellent teaching case: no context, no patina in the grooves, and anachronisms in every scene.'),
    debate: L('Кабрера ги приписва на изчезнало човечество. Няма нито един камък, открит при контролирани разкопки с такива сцени.', 'Cabrera attributed them to a vanished humanity. Not one stone with such scenes has come from a controlled excavation.'),
    prov: [['1966', L('Кабрера получава първия камък', 'Cabrera receives his first stone')]], rel: ['quimbaya-airplanes', 'crystal-skull'], tags: ['dona', 'forgery'],
    sources: [src.wiki('Ica stones', 'Ica_stones'), src.book('K. Feder, Encyclopedia of Dubious Archaeology, Greenwood, 2010')]
  },
  {
    id: 'crystal-skull', type: 'forgery', name: L('Кристалният череп на Британския музей', 'Crystal Skull of the British Museum'), alt: [], period: 'modern', year: 1880, civ: null, country: null, date: L('XIX в.', '19th century'), origin: L('Вероятно Европа', 'Probably Europe'),
    found: { place: L('Няма документирано откриване', 'No documented discovery'), date: null, by: L('На пазара чрез парижкия антиквар Йожен Бобан', 'Marketed through the Paris dealer Eugène Boban'), site: null, at: null },
    material: L('Планински кристал', 'Rock crystal'), dim: null, weight: null, inv: 'Am1898,-.1', museum: 'british-museum', custody: 'owned', owner: BM, auth: 'modern', status: 'established',
    desc: L('Купен през 1897 г. от „Тифани“ като ацтекска творба. Електронна микроскопия показва следи от въртящ се диск, какъвто в Мезоамерика преди Колумб не е имало.', 'Bought in 1897 from Tiffany & Co. as an Aztec work. Electron microscopy shows marks of a rotary wheel, a tool unknown in pre-Columbian Mesoamerica.'),
    sig: L('Музеят го излага честно като фалшификат: следите от инструмента разкриват възрастта.', 'The museum displays it honestly as a fake: the tool marks give away its age.'), debate: null,
    prov: [['преди 1886|before 1886', L('Антикварят Бобан го предлага за продажба', 'The dealer Boban offers it for sale')], ['1897', L('Купен от „Тифани“', 'Bought from Tiffany & Co.')], ['2008', L('Публикуван е микроскопски анализ', 'Microscopic analysis is published')]],
    rel: ['ica-stones', 'quimbaya-airplanes'], tags: ['forgery'],
    sources: [src.wiki('Crystal skull', 'Crystal_skull'), src.book('M. Sax et al., “The origins of two purportedly pre-Columbian Mexican crystal skulls”, Journal of Archaeological Science 35 (2008)')]
  },
  {
    id: 'benin-bronzes', type: 'relief', name: L('Бенински бронзи', 'Benin Bronzes'), alt: [], period: 'medieval', year: 1550, civ: 'west-africa', country: 'NG', date: L('Предимно XVI–XVIII в.', 'Mostly 16th–18th century'), origin: L('Бенин Сити, кралство Бенин', 'Benin City, Kingdom of Benin'),
    found: { place: L('Кралският дворец, Бенин Сити (плячкосани)', 'Royal palace, Benin City (looted)'), date: '1897-02', by: L('Британска наказателна експедиция', 'British punitive expedition'), site: null, at: at(5.62, 6.335) },
    material: L('Месинг, бронз, слонова кост', 'Brass, bronze, ivory'), dim: null, weight: null, inv: null, museum: 'british-museum', custody: 'disputed', owner: L('Хиляди предмети в над сто колекции; част вече са върнати на Нигерия', 'Thousands of objects in over a hundred collections; some have been returned to Nigeria'), auth: 'authentic', status: 'established',
    desc: L('Релефни плочи и глави, които разказват историята на двора на оба. Плячкосани са при превземането на града и разпродадени по света.', 'Relief plaques and heads that tell the history of the Oba’s court. They were looted when the city was taken and sold across the world.'),
    sig: L('Техника на леене на световно равнище и най-видимият тест за реституционната политика на музеите.', 'World-class casting and the most visible test of museums’ restitution policy.'), debate: null,
    prov: [['1897', L('Плячкосани', 'Looted')], ['2022', L('Германия прехвърля собствеността върху над 1000 предмета на Нигерия', 'Germany transfers title to over 1,000 objects to Nigeria')], ['2025', L('Нидерландия връща 119 предмета', 'The Netherlands returns 119 objects')]],
    claim: L('Искания за реституция от Нигерия и двора на Бенин', 'Restitution claims by Nigeria and the Benin court'), rel: ['parthenon-sculptures', 'hoa-hakananaia'], tags: ['restitution', 'looted'],
    sources: [src.wiki('Benin Bronzes', 'Benin_Bronzes'), src.web('Digital Benin', 'https://digitalbenin.org/'), src.book('D. Hicks, The Brutish Museums, Pluto Press, 2020')]
  },
  {
    id: 'hoa-hakananaia', type: 'statue', name: L('Хоа Хакананаиа', 'Hoa Hakananai‘a'), alt: [], period: 'medieval', year: 1200, civ: 'rapanui', country: 'CL', date: L('ок. 1000–1600 г.', 'c. AD 1000–1600'), origin: L('Рапа Нуи', 'Rapa Nui'),
    found: { place: L('Оронго, Великденски остров', 'Orongo, Easter Island'), date: '1868-11', by: L('Екипажът на британския кораб „Топаз“', 'Crew of HMS Topaze'), site: 'rapa-nui', at: at(-109.443, -27.189) },
    material: L('Базалт', 'Basalt'), dim: L('Височина 2,42 м', 'Height 2.42 m'), weight: L('ок. 4 тона', 'c. 4 tonnes'), inv: 'Oc1869,1005.1', museum: 'british-museum', custody: 'claim', owner: BM, auth: 'authentic', status: 'established',
    desc: L('Моаи от базалт с релефи на гърба, добавени по-късно, които принадлежат на култа към човека птица.', 'A basalt moai with reliefs added later to its back, belonging to the birdman cult.'),
    sig: L('Една фигура пази две религии на острова, едната издълбана върху другата.', 'One figure preserves two religions of the island, one carved over the other.'), debate: null,
    prov: [['1868', L('Взет от Оронго', 'Taken from Orongo')], ['1869', L('Подарен от кралица Виктория на музея', 'Given to the museum by Queen Victoria')], ['2018', L('Делегация от Рапа Нуи иска връщането му', 'A Rapa Nui delegation asks for its return')]],
    claim: L('Искане от общността Рапа Нуи', 'Claim by the Rapa Nui community'), rel: ['olmec-head', 'parthenon-sculptures'], tags: ['restitution'],
    sources: [src.wiki('Hoa Hakananai‘a', 'Hoa_Hakananai%27a'), src.web('British Museum Collection', 'https://www.britishmuseum.org/collection')]
  }
]
