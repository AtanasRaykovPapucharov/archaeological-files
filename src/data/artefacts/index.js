import mediterranean from './mediterranean.js'
import thrace from './thrace-balkans.js'
import east from './near-east-egypt.js'
import europe from './europe.js'
import world from './world.js'
import { byId } from '../helpers.js'

/** To add a collection: create a file with the same shape and spread it here. */
export const artefacts = [...mediterranean, ...thrace, ...east, ...europe, ...world]
export const artefactMap = byId(artefacts)
