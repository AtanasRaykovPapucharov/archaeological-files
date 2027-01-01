/** One place that knows the route of every record kind. */
export const routeOf = (kind, id) => ({ artefact: `/artefacts/${id}`, site: `/sites/${id}`, museum: `/museums/${id}`, mystery: `/mysteries/${id}`, crime: `/art-crime/${id}`, article: `/encyclopedia/${id}`, person: `/people/${id}`, symbol: `/symbols/${id}`, civilization: `/civilizations/${id}` })[kind]
