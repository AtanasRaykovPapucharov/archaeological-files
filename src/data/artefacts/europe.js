import { L, at, src } from '../helpers.js'

export default [
  {
    id: 'nebra-sky-disc', type: 'astronomical', name: L('Небесният диск от Небра', 'Nebra Sky Disc'), alt: ['Himmelsscheibe von Nebra'], period: 'bronze', year: -1700, civ: 'prehistoric-europe', country: 'DE', date: L('Заровен ок. 1600 г. пр.Хр.; изработен вероятно 1–2 века по-рано', 'Buried c. 1600 BC; probably made one or two centuries earlier'), origin: null,
    found: { place: L('Възвишението Мителберг край Небра', 'Mittelberg hill near Nebra'), date: '1999-07-04', by: L('Иманяри с металотърсач', 'Looters with a metal detector'), site: null, at: at(11.52, 51.28, 'approx') },
    material: L('Бронз със златни апликации', 'Bronze with gold appliqués'), dim: L('Диаметър ок. 32 см', 'Diameter c. 32 cm'), weight: L('ок. 2 кг', 'c. 2 kg'), inv: 'HK 2002:1649a', museum: 'halle', custody: 'owned', owner: L('Провинция Саксония-Анхалт', 'State of Saxony-Anhalt'), auth: 'authentic', status: 'established',
    desc: L('Бронзов диск със златни Слънце или пълнолуние, полумесец, звезди и две дъги, които маркират изгревите и залезите между слънцестоянията.', 'A bronze disc with a gold sun or full moon, a crescent, stars and two arcs marking the sunrises and sunsets between the solstices.'),
    sig: L('Най-старото познато конкретно изображение на небесни явления. Възстановен е при полицейска акция в Базел през 2002 г.', 'The oldest known concrete depiction of celestial phenomena. It was recovered in a police operation in Basel in 2002.'),
    debate: L('През 2020 г. Руперт Гебхард и Рюдигер Краузе предлагат датировка в желязната епоха, защото находката е изровена незаконно. Екип с водещ автор Ернст Перницка отговаря с доказателства за бронзовата епоха.', 'In 2020 Rupert Gebhard and Rüdiger Krause proposed an Iron Age date, because the find was illicitly dug. A team led by Ernst Pernicka replied with evidence for the Bronze Age.'),
    prov: [['1999', L('Изровен незаконно и продаден', 'Looted and sold')], ['2002', L('Задържане в Базел; предаден на Хале', 'Sting in Basel; transferred to Halle')], ['2013', L('Включен в „Паметта на света“ на ЮНЕСКО', 'Added to UNESCO’s Memory of the World')]],
    rel: ['antikythera-mechanism', 'sun-stone', 'gundestrup-cauldron'], tags: ['astronomy', 'looted'],
    sources: [src.wiki('Nebra sky disc', 'Nebra_sky_disc'), src.web('Landesmuseum für Vorgeschichte, Halle', 'https://www.landesmuseum-vorgeschichte.de/en/'), src.book('E. Pernicka et al., “Why the Nebra Sky Disc Dates to the Early Bronze Age”, Archaeologia Austriaca 104 (2020)')]
  },
  {
    id: 'voynich-manuscript', type: 'manuscript', name: L('Ръкописът на Войнич', 'Voynich Manuscript'), alt: ['Beinecke MS 408'], period: 'medieval', year: 1420, civ: 'medieval-europe', country: null, date: L('Пергаментът е от 1404–1438 г. (радиовъглерод)', 'Parchment dated 1404–1438 (radiocarbon)'), origin: L('Неизвестен; предполага се Централна Европа или Северна Италия', 'Unknown; Central Europe or northern Italy is suggested'),
    found: { place: L('Йезуитски колеж във Вила Мондрагоне, Фраскати', 'Jesuit college at Villa Mondragone, Frascati'), date: '1912', by: L('Купен от антикваря Уилфрид Войнич', 'Bought by the book dealer Wilfrid Voynich'), site: null, at: at(12.70, 41.80, 'approx') },
    material: L('Мастило и бои върху пергамент', 'Ink and paint on vellum'), dim: L('ок. 23,5 × 16 см, около 240 страници', 'c. 23.5 × 16 cm, about 240 pages'), weight: null, inv: 'MS 408', museum: 'beinecke', custody: 'owned', owner: L('Йейлски университет', 'Yale University'), auth: 'authentic', status: 'research',
    desc: L('Илюстрована книга с непозната писменост, неразпознати растения, астрологически диаграми и къпещи се жени. Никое предложено разчитане не е прието от специалистите.', 'An illustrated book in an unknown script with unidentified plants, astrological diagrams and bathing women. No proposed decipherment has been accepted by specialists.'),
    sig: L('Най-известният неразчетен текст в света и изпитание за криптографията, от Уилям Фридман до машинното обучение.', 'The world’s most famous unread text and a proving ground for cryptography, from William Friedman to machine learning.'),
    debate: L('Шифър, изкуствен език, непознат език с естествена структура или безсмислен текст: статистиката позволява повече от едно обяснение.', 'A cipher, a constructed language, an unrecorded natural language or meaningless text: the statistics allow more than one explanation.'),
    prov: [['XVII в.|17th c.', L('Писмо от Ян Марек Марци твърди, че е принадлежал на Рудолф II', 'A letter by Johannes Marcus Marci claims it belonged to Rudolf II')], ['1912', L('Купен от Войнич', 'Bought by Voynich')], ['1969', L('Дарен на Йейл от Ханс Петер Краус', 'Given to Yale by Hans P. Kraus')]],
    rel: ['phaistos-disc', 'piri-reis', 'isaiah-scroll'], tags: ['undeciphered', 'writing'],
    sources: [src.wiki('Voynich manuscript', 'Voynich_manuscript'), src.web('Beinecke Library: Voynich Manuscript', 'https://beinecke.library.yale.edu/collections/highlights/voynich-manuscript')]
  },
  {
    id: 'sutton-hoo-helmet', type: 'weapon', name: L('Шлемът от Сътън Ху', 'Sutton Hoo Helmet'), alt: [], period: 'medieval', year: 620, civ: 'anglo-saxon', country: 'GB', date: L('Началото на VII в.', 'Early 7th century AD'), origin: null,
    found: { place: L('Могила 1, Сътън Ху, Съфък', 'Mound 1, Sutton Hoo, Suffolk'), date: '1939', by: L('Базил Браун; екип на Чарлз Филипс', 'Basil Brown; team of Charles Phillips'), site: 'sutton-hoo', at: at(1.3385, 52.0890) },
    material: L('Желязо, калайдисан бронз, гранати, позлата', 'Iron, tinned bronze, garnets, gilding'), dim: null, weight: null, inv: '1939,1010.93', museum: 'british-museum', custody: 'owned', owner: L('Попечителите на Британския музей, дар от Едит Прити', 'The Trustees of the British Museum, gift of Edith Pretty'), auth: 'authentic', status: 'established',
    desc: L('Шлем с маска, чиито вежди, нос и мустаци образуват летящ дракон. Сглобен е два пъти от стотици ръждясали парчета.', 'A helmet with a face mask whose eyebrows, nose and moustache form a flying dragon. It was reassembled twice from hundreds of corroded fragments.'),
    sig: L('Вероятно от гроба на източноанглийския крал Редвалд. Находката променя представата за „тъмните векове“.', 'Probably from the grave of King Rædwald of East Anglia. The find changed the picture of the “Dark Ages”.'),
    debate: L('Тялото не е запазено, затова самоличността на погребания остава предположение.', 'No body survived, so the identity of the buried person remains an inference.'),
    prov: [['1939', L('Разкопан и дарен от собственичката на земята', 'Excavated and donated by the landowner')], ['1971', L('Втора, вярна реконструкция', 'Second, accurate reconstruction')]],
    rel: ['ulfberht-sword', 'cotofenesti-helmet'], tags: ['burial'],
    sources: [src.wiki('Sutton Hoo helmet', 'Sutton_Hoo_helmet'), src.web('British Museum: 1939,1010.93', 'https://www.britishmuseum.org/collection/object/H_1939-1010-93')]
  },
  {
    id: 'ulfberht-sword', type: 'weapon', name: L('Мечовете „Улфберт“', 'Ulfberht Swords'), alt: ['+VLFBERH+T'], period: 'medieval', year: 900, civ: 'vikings', country: null, date: L('ок. IX–XI в.', 'c. 9th–11th century AD'), origin: L('Вероятно франкски земи по Рейн', 'Probably Frankish lands on the Rhine'),
    found: { place: L('Около 170 меча в Европа, най-много в Норвегия', 'About 170 swords across Europe, most in Norway'), date: null, by: null, site: null, at: at(7.6, 50.36, 'region') },
    material: L('Желязо и стомана', 'Iron and steel'), dim: null, weight: null, inv: null, museum: null, custody: 'various', owner: L('Много музеи', 'Many museums'), auth: 'authentic', status: 'research',
    desc: L('Мечове с вковано в острието име. Част от тях са от необичайно чиста високовъглеродна стомана, други са много по-слаби и вероятно имитации.', 'Swords with a name inlaid in the blade. Some are made of unusually pure high-carbon steel; others are much poorer and probably imitations.'),
    sig: L('Средновековна търговска марка, заедно със средновековни фалшификати.', 'A medieval trademark, complete with medieval counterfeits.'),
    debate: L('Предполага се внос на тигелна стомана от Изтока, но местно производство не е изключено.', 'Imported crucible steel from the East is suggested, but local production is not ruled out.'),
    prov: [['IX–XI в.|9th–11th c.', L('Разпространение от Рейн до Волга', 'Spread from the Rhine to the Volga')]], rel: ['sutton-hoo-helmet'], tags: ['technology'],
    sources: [src.wiki('Ulfberht swords', 'Ulfberht_swords'), src.book('A. Williams, “A Metallurgical Study of Some Viking Swords”, Gladius 29 (2009)')]
  },
  {
    id: 'venus-willendorf', type: 'sculpture', name: L('Вилендорфската Венера', 'Venus of Willendorf'), alt: [], period: 'paleolithic', year: -28000, civ: 'prehistoric-europe', country: 'AT', date: L('ок. 30 000 години', 'c. 30,000 years old'), origin: null,
    found: { place: L('Вилендорф, долината Вахау', 'Willendorf, Wachau valley'), date: '1908-08-07', by: L('Работникът Йохан Веран; екип на Сомбати, Байер и Обермайер', 'The workman Johann Veran; team of Szombathy, Bayer and Obermaier'), site: null, at: at(15.40, 48.32, 'approx') },
    material: L('Оолитен варовик с червена охра', 'Oolitic limestone with red ochre'), dim: L('Височина 11,1 см', 'Height 11.1 cm'), weight: null, inv: null, museum: 'nhm-vienna', custody: 'owned', owner: L('Австрийската държава', 'The Austrian state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Малка женска фигура без лице, с грижливо оформена глава. Изследване от 2022 г. сочи, че камъкът вероятно произхожда от Северна Италия.', 'A small faceless female figure with a carefully worked head. A 2022 study suggests the stone probably came from northern Italy.'),
    sig: L('Пътувала е стотици километри в ръцете на ловци и събирачи.', 'It travelled hundreds of kilometres in the hands of hunter-gatherers.'),
    debate: L('Богиня, амулет за плодовитост или автопортрет: значението не може да се докаже.', 'Goddess, fertility charm or self-portrait: the meaning cannot be proven.'),
    prov: [['1908', L('Открита при разкопки', 'Found in excavation')]], rel: ['lion-man', 'dogu'], tags: [],
    sources: [src.wiki('Venus of Willendorf', 'Venus_of_Willendorf'), src.web('Naturhistorisches Museum Wien', 'https://www.nhm-wien.ac.at/en')]
  },
  {
    id: 'lion-man', type: 'sculpture', name: L('Човекът лъв', 'Lion-man'), alt: ['Löwenmensch'], period: 'paleolithic', year: -38000, civ: 'prehistoric-europe', country: 'DE', date: L('ок. 35 000–41 000 години', 'c. 35,000–41,000 years old'), origin: null,
    found: { place: L('Пещерата Холенщайн-Щадел, Швабска Юра', 'Hohlenstein-Stadel cave, Swabian Jura'), date: '1939-08-25', by: L('Ото Фьолцинг и Роберт Ветцел', 'Otto Völzing and Robert Wetzel'), site: null, at: at(10.17, 48.55, 'approx') },
    material: L('Бивник от мамут', 'Mammoth ivory'), dim: L('Височина 31,1 см', 'Height 31.1 cm'), weight: null, inv: null, museum: 'ulm', custody: 'owned', owner: L('Музей Улм', 'Museum Ulm'), auth: 'authentic', status: 'established',
    desc: L('Човешко тяло с глава на пещерен лъв. Фрагментите са извадени седмица преди Втората световна война и са разпознати като фигура едва през 1969 г.', 'A human body with the head of a cave lion. The fragments were excavated a week before the Second World War and recognised as a figure only in 1969.'),
    sig: L('Сред най-старите изображения на нещо, което не съществува в природата: пряко свидетелство за въображение.', 'Among the oldest images of something that does not exist in nature: direct evidence of imagination.'), debate: null,
    prov: [['1939', L('Разкопан на парчета', 'Excavated in pieces')], ['1969', L('Йоахим Хан сглобява първите 200 фрагмента', 'Joachim Hahn assembles the first 200 fragments')], ['2013', L('Ново сглобяване с допълнителни находки', 'New assembly with additional finds')]],
    rel: ['venus-willendorf'], tags: [],
    sources: [src.wiki('Lion-man', 'Lion-man'), src.unesco('Caves and Ice Age Art in the Swabian Jura', 1527)]
  }
]
