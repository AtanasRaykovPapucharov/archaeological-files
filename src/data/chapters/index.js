import { L, byId } from '../helpers.js'
import { part1 } from './part1.js'
import { part2 } from './part2.js'
export const scenes = [...part1, ...part2]
export const sceneMap = byId(scenes)
export const firstScene = 'start'
export const chapters = [
  { n: 1, title: L('Пакетът', 'The Package') }, { n: 2, title: L('Огледала', 'Mirrors') }, { n: 3, title: L('Ръцете на фалшификатора', 'The Forger’s Hands') },
  { n: 4, title: L('Лот 88', 'Lot 88') }, { n: 5, title: L('Двадесет и шест витрини', 'Twenty-Six Showcases') }, { n: 6, title: L('Буквата ѣ', 'The Letter Ѣ') },
  { n: 7, title: L('Врата 26', 'Door 26') }, { n: 8, title: L('Танцуващите', 'The Dancers') }, { n: 9, title: L('Едно изречение', 'One Sentence') }, { n: 10, title: L('Последният артефакт', 'The Last Artefact') }
]
export const endings = [
  { id: 'trap', scene: 'end-trap', title: L('Ловецът и капанът', 'The Hunter and the Trap'), hint: L('Спечели доверието на свидетелите и намери почти всичко.', 'Win the witnesses’ trust and find almost everything.') },
  { id: 'truth', scene: 'end-truth', title: L('Последният артефакт', 'The Last Artefact'), hint: L('Вярното име и три решаващи улики.', 'The right name and three decisive clues.') },
  { id: 'half', scene: 'end-half', title: L('Половин истина', 'Half a Truth'), hint: L('Вярното име, но слаби доказателства.', 'The right name, but weak proof.') },
  { id: 'wrong', scene: 'end-wrong', title: L('Грешното име', 'The Wrong Name'), hint: L('Обвини невинен.', 'Accuse an innocent person.') },
  { id: 'silence', scene: 'end-silence', title: L('Мълчанието', 'Silence'), hint: L('Всяка книга има цена.', 'Every book has a price.') }
]
