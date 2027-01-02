import { L, at, src } from '../helpers.js'
const BGState = L('Българската държава', 'The Bulgarian state')

export default [
  {
    id: 'varna-gold', type: 'treasure', name: L('Златото от Варненския некропол', 'Gold of the Varna Necropolis'), alt: [], period: 'copper', year: -4500, civ: 'prehistoric-europe', country: 'BG', date: L('ок. 4600–4300 г. пр.Хр.', 'c. 4600–4300 BC'), origin: null,
    found: { place: L('Варненски халколитен некропол', 'Varna Chalcolithic Necropolis'), date: '1972', by: L('Багеристът Райчо Маринов; разкопки на Иван Иванов и Михаил Лазаров', 'Excavator operator Raycho Marinov; excavations by Ivan Ivanov and Mihail Lazarov'), site: 'varna-necropolis', at: at(27.86, 43.21, 'approx') },
    material: L('Злато', 'Gold'), dim: L('Над 3000 предмета', 'Over 3,000 objects'), weight: L('общо около 6 кг', 'about 6 kg in total'), inv: null, museum: 'varna', custody: 'owned', owner: BGState, auth: 'authentic', status: 'established',
    desc: L('Златни накити, апликации и обковки на скиптри от близо 300 гроба на медната епоха. Гроб 43 съдържа повече злато, отколкото е познато от целия останал свят по онова време.', 'Gold ornaments, appliqués and sceptre fittings from nearly 300 Copper Age graves. Grave 43 held more gold than is known from the rest of the world at the time.'),
    sig: L('Най-старото обработено злато, открито в такова количество, и ранно доказателство за рязко социално неравенство в Европа.', 'The oldest worked gold found in such quantity, and early evidence of sharp social inequality in Europe.'), debate: null,
    prov: [['1972', L('Случайно открити при изкоп', 'Found by chance during trenching')], ['1972–1991', L('Системни разкопки', 'Systematic excavation')], ['днес|today', L('Варненски археологически музей и Национален исторически музей', 'Varna Archaeological Museum and National Museum of History')]],
    rel: ['panagyurishte-treasure', 'valchitran-treasure', 'mask-agamemnon'], tags: ['gold', 'burial', 'bulgaria'],
    sources: [src.wiki('Varna Necropolis', 'Varna_Necropolis'), src.book('T. Higham et al., “New perspectives on the Varna cemetery”, Antiquity 81 (2007)'), src.web('Varna Archaeological Museum', 'https://www.museumvarna.com/en/exposures/archaeological-museum/')]
  },
  {
    id: 'valchitran-treasure', type: 'treasure', name: L('Вълчитрънско златно съкровище', 'Valchitran Treasure'), alt: ['Vulchitrun'], period: 'bronze', year: -1300, civ: 'thrace', country: 'BG', date: L('Късна бронзова епоха, ок. XVI–XII в. пр.Хр.', 'Late Bronze Age, c. 16th–12th century BC'), origin: null,
    found: { place: L('Вълчитрън, Плевенско', 'Valchitran, Pleven Province'), date: '1924-12-28', by: L('Братята Тодор и Никола Цветанови', 'Brothers Todor and Nikola Tsvetanov'), site: null, at: at(24.90, 43.42, 'approx') },
    material: L('Злато, сребро, електрон', 'Gold, silver, electrum'), dim: L('13 предмета', '13 objects'), weight: L('ок. 12,5 кг', 'c. 12.5 kg'), inv: null, museum: 'naim-sofia', custody: 'owned', owner: BGState, auth: 'authentic', status: 'established',
    desc: L('Най-тежкото златно съкровище, намерено в България: голям кантарос, черпаци, дискове с инкрустация от сребро и уникален троен съд.', 'The heaviest gold treasure found in Bulgaria: a large kantharos, ladles, discs inlaid with silver and a unique triple vessel.'),
    sig: L('Показва металообработка на микенско равнище на север от Балкана.', 'Shows metalworking of Mycenaean quality north of the Balkan range.'),
    debate: L('Намерено е без археологически контекст, затова датировката почива на стилови сравнения.', 'It was found without archaeological context, so the date rests on stylistic comparison.'),
    prov: [['1924', L('Изорано в лозе; част от съдовете са нарязани от намирачите', 'Ploughed up in a vineyard; some vessels were cut up by the finders')], ['1925', L('Купено за Народния музей в София', 'Bought for the National Museum in Sofia')]],
    rel: ['varna-gold', 'panagyurishte-treasure', 'rogozen-treasure'], tags: ['gold', 'bulgaria', 'thrace'],
    sources: [src.wiki('Vulchitrun Treasure', 'Vulchitrun_Treasure'), src.web('National Archaeological Institute with Museum', 'https://naim.bg/en/content/category/300/53/')]
  },
  {
    id: 'panagyurishte-treasure', type: 'treasure', name: L('Панагюрско златно съкровище', 'Panagyurishte Treasure'), alt: [], period: 'classical', year: -300, civ: 'thrace', country: 'BG', date: L('Края на IV – началото на III в. пр.Хр.', 'Late 4th – early 3rd century BC'), origin: L('Вероятно работилница в Лампсак', 'Probably a workshop in Lampsacus'),
    found: { place: L('Мерул, край Панагюрище', 'Merul, near Panagyurishte'), date: '1949-12-08', by: L('Братята Павел, Петко и Михаил Дейкови', 'Brothers Pavel, Petko and Mihail Deikov'), site: null, at: at(24.19, 42.50, 'approx') },
    material: L('Злато', 'Gold'), dim: L('9 съда', '9 vessels'), weight: L('6,164 кг', '6.164 kg'), inv: null, museum: 'plovdiv', custody: 'owned', owner: BGState, auth: 'authentic', status: 'established',
    desc: L('Фиала, амфора-ритон и седем ритона с форма на животински и женски глави. Надписи посочват теглото на съдовете в лампсакски и друг стандарт.', 'A phiale, an amphora-rhyton and seven rhyta shaped as animal and female heads. Inscriptions give the weight of the vessels in Lampsacene and another standard.'),
    sig: L('Царски сервиз за пир, който съчетава гръцка митология, персийски форми и тракийска поръчка.', 'A royal drinking set that combines Greek mythology, Persian shapes and a Thracian patron.'), debate: null,
    prov: [['1949', L('Намерено от работници в керемидена фабрика', 'Found by workers at a tile factory')], ['след 1949|after 1949', L('Археологически музей, Пловдив; често гостува в София, Панагюрище и чужбина', 'Archaeological Museum, Plovdiv; often shown in Sofia, Panagyurishte and abroad')]],
    rel: ['rogozen-treasure', 'seuthes-head', 'varna-gold'], tags: ['gold', 'bulgaria', 'thrace'],
    sources: [src.wiki('Panagyurishte Treasure', 'Panagyurishte_Treasure'), src.web('Regional Archaeological Museum – Plovdiv', 'https://archaeologicalmuseumplovdiv.org/')]
  },
  {
    id: 'rogozen-treasure', type: 'treasure', name: L('Рогозенско сребърно съкровище', 'Rogozen Treasure'), alt: [], period: 'classical', year: -400, civ: 'thrace', country: 'BG', date: L('V–IV в. пр.Хр.', '5th–4th century BC'), origin: null,
    found: { place: L('Рогозен, Врачанско', 'Rogozen, Vratsa Province'), date: '1985', by: L('Иван Димитров при изкоп; втората част от Богдан Николов, Спас Машов и Пламен Иванов на 6 януари 1986 г.', 'Ivan Dimitrov while digging; the second part by Bogdan Nikolov, Spas Mashov and Plamen Ivanov on 6 January 1986'), site: null, at: at(23.95, 43.48, 'approx') },
    material: L('Сребро с позлата', 'Silver with gilding'), dim: L('165 съда: 108 фиали, 55 канички, 3 чаши (в литературата броят по групи варира с един)', '165 vessels: 108 phialae, 55 jugs, 3 goblets (group counts in the literature differ by one)'), weight: L('ок. 20 кг', 'c. 20 kg'), inv: null, museum: 'rim-vratsa', custody: 'owned', owner: BGState, auth: 'authentic', status: 'established',
    desc: L('Най-голямото тракийско сребърно съкровище. Надписи с имената на царе като Котис I и на селища свързват съдовете с двора на одрисите.', 'The largest Thracian silver hoard. Inscriptions naming rulers such as Cotys I, and settlements, tie the vessels to the Odrysian court.'),
    sig: L('Каталог на тракийската митология в сребро и един от малкото писмени източници за владетелските дарове.', 'A catalogue of Thracian mythology in silver and one of the few written sources on royal gift-giving.'), debate: null,
    prov: [['1985', L('Първата група от 65 съда е изкопана в частен двор', 'The first group of 65 vessels is dug up in a private garden')], ['1986', L('Археолози откриват още 100', 'Archaeologists find another 100')], ['днес|today', L('Основната част е във Враца', 'The main body is kept in Vratsa')]],
    rel: ['panagyurishte-treasure', 'seuthes-head', 'gundestrup-cauldron'], tags: ['silver', 'bulgaria', 'thrace'],
    sources: [src.wiki('Rogozen Treasure', 'Rogozen_Treasure'), src.web('Regional Historical Museum – Vratsa', 'https://www.vratsamuseum.com/'), src.book('A. Fol (ed.), The Rogozen Treasure, Sofia, 1989')]
  },
  {
    id: 'seuthes-head', type: 'statue', name: L('Бронзовата глава на Севт III', 'Bronze Head of Seuthes III'), alt: [], period: 'classical', year: -300, civ: 'thrace', country: 'BG', date: L('Края на IV – началото на III в. пр.Хр.', 'Late 4th – early 3rd century BC'), origin: null,
    found: { place: L('Могилата Голяма Косматка край Шипка', 'Golyama Kosmatka mound near Shipka'), date: '2004', by: L('Георги Китов', 'Georgi Kitov'), site: 'kazanlak', at: at(25.33, 42.69, 'approx') },
    material: L('Бронз; очи от алабастър и стъклена паста; мигли от мед', 'Bronze; eyes of alabaster and glass paste; copper eyelashes'), dim: null, weight: null, inv: null, museum: 'naim-sofia', custody: 'owned', owner: BGState, auth: 'authentic', status: 'established',
    desc: L('Портрет на одриския цар Севт III, ритуално заровен пред входа на собствената му гробница. Шията показва, че главата е отделена от цяла статуя.', 'A portrait of the Odrysian king Seuthes III, ritually buried before the entrance of his own tomb. The neck shows it was separated from a full statue.'),
    sig: L('Един от най-силните индивидуални портрети на елинистическата епоха.', 'One of the most powerful individual portraits of the Hellenistic age.'), debate: null,
    prov: [['2004', L('Открита при редовни разкопки', 'Found in a regular excavation')], ['след 2004|after 2004', L('НАИМ – БАН, София; показвана в Лувъра и музея „Гети“', 'NAIM – BAS, Sofia; exhibited at the Louvre and the Getty Museum')]],
    rel: ['panagyurishte-treasure', 'rogozen-treasure'], tags: ['bulgaria', 'thrace', 'burial'],
    sources: [src.wiki('Seuthes III', 'Seuthes_III'), src.web('National Archaeological Institute with Museum', 'https://naim.bg/en/content/category/300/53/')]
  },
  {
    id: 'cotofenesti-helmet', type: 'weapon', name: L('Златният шлем от Коцофенещи', 'Helmet of Coțofenești'), alt: ['Coiful de la Coțofenești'], period: 'classical', year: -450, civ: 'dacia', country: 'RO', date: L('ок. 450 г. пр.Хр.', 'c. 450 BC'), origin: null,
    found: { place: L('Пояна Коцофенещи, Румъния', 'Poiana Coțofenești, Romania'), date: '1929', by: L('Дете от селото', 'A village child'), site: null, at: at(26.14, 45.16, 'approx') },
    material: L('Злато', 'Gold'), dim: null, weight: L('ок. 770 г', 'c. 770 g'), inv: null, museum: 'mnir', custody: 'owned', owner: L('Румънската държава', 'The Romanian state'), auth: 'authentic', status: 'established',
    desc: L('Церемониален гетски шлем с изковани очи над челото, които трябвало да отблъскват злото. Откраднат е през януари 2025 г. от музея „Дренте“ в Асен и е възстановен през април 2026 г.', 'A ceremonial Getic helmet with embossed eyes above the brow, meant to ward off evil. It was stolen in January 2025 from the Drents Museum in Assen and recovered in April 2026.'),
    sig: L('Сред най-важните предмети на северните траки и доказателство колко уязвими са шедьоврите, когато пътуват.', 'Among the key objects of the northern Thracians, and proof of how exposed masterpieces are when they travel.'), debate: null,
    prov: [['1929', L('Случайна находка', 'Chance find')], ['2025-01-25', L('Откраднат при изложба в Нидерландия', 'Stolen from an exhibition in the Netherlands')], ['2026-04', L('Показан като намерен, леко огънат; върнат в Букурещ', 'Shown recovered, slightly dented; returned to Bucharest')]],
    rel: ['panagyurishte-treasure', 'rogozen-treasure', 'sutton-hoo-helmet'], tags: ['gold', 'looted', 'thrace'],
    sources: [src.wiki('Helmet of Coțofenești', 'Helmet_of_Co%C8%9Bofene%C8%99ti'), src.web('Netherlands Public Prosecution Service, 2 April 2026', 'https://www.prosecutionservice.nl/latest/news/2026/04/02/stolen-romanian-art-treasures-returned-to-romania')]
  },
  {
    id: 'gundestrup-cauldron', type: 'religious', name: L('Котелът от Гундеструп', 'Gundestrup Cauldron'), alt: ['Gundestrupkarret'], period: 'iron', year: -100, civ: 'celts', country: 'DK', date: L('Вероятно II–I в. пр.Хр.', 'Probably 2nd–1st century BC'), origin: L('Спорен: Югоизточна Европа или Галия', 'Disputed: south-eastern Europe or Gaul'),
    found: { place: L('Торфище Ревемосе, Ютландия', 'Rævemose bog, Jutland'), date: '1891-05-28', by: L('Копачи на торф', 'Peat cutters'), site: null, at: at(9.56, 56.82, 'approx') },
    material: L('Сребро с частична позлата', 'Partly gilded silver'), dim: L('Диаметър 69 см, височина 42 см', 'Diameter 69 cm, height 42 cm'), weight: L('ок. 9 кг', 'c. 9 kg'), inv: null, museum: 'copenhagen', custody: 'owned', owner: L('Датската държава', 'The Danish state'), auth: 'authentic', status: 'disputed-reading',
    desc: L('Сребърен ритуален котел, разглобен и оставен в торфище. Плочите показват рогато божество, воини, слонове и бикове.', 'A silver ritual cauldron taken apart and left in a bog. Its plates show an antlered deity, warriors, elephants and bulls.'),
    sig: L('Келтски образи, изпълнени с техника, която много изследователи свързват с тракийски майстори от долен Дунав.', 'Celtic imagery in a technique many researchers link to Thracian smiths on the lower Danube.'),
    debate: L('Рогозенските съдове са сред най-близките технически паралели, но мястото на изработка остава недоказано.', 'The Rogozen vessels are among the closest technical parallels, but the place of manufacture is unproven.'),
    prov: [['1891', L('Намерен разглобен', 'Found dismantled')], ['след 1891|after 1891', L('Национален музей на Дания', 'National Museum of Denmark')]],
    rel: ['rogozen-treasure', 'nebra-sky-disc'], tags: ['silver', 'thrace'],
    sources: [src.wiki('Gundestrup cauldron', 'Gundestrup_cauldron'), src.web('National Museum of Denmark', 'https://en.natmus.dk/')]
  }
]
