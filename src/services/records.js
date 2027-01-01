import { artefactMap } from 'src/data/artefacts'
import { siteMap } from 'src/data/archaeological-sites'
import { museumMap } from 'src/data/museums'
import { mysteryMap } from 'src/data/mysteries'
import { crimeMap } from 'src/data/crimes'
import { articleMap } from 'src/data/encyclopedia'
import { peopleMap } from 'src/data/people'
import { symbolMap } from 'src/data/symbols'
import { civMap } from 'src/data/civilizations'
const maps = { artefact: artefactMap, site: siteMap, museum: museumMap, mystery: mysteryMap, crime: crimeMap, article: articleMap, person: peopleMap, symbol: symbolMap, civilization: civMap }
export const recordOf = (kind, id) => maps[kind]?.[id] || null
export const kinds = Object.keys(maps)
export const allOf = (kind) => Object.values(maps[kind])
