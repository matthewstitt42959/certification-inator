import ab100 from './ab-100.js'
import ai103 from './ai-103.js'
import gh300 from './gh-300.js'
import pythonBasics from './python-basics.js'
import react from './react.js'

// To add a cert, create a pack file and list it here. The README has the format.
export const packs = [pythonBasics, ai103, react, ab100, gh300]

export const findPack = (packId) => packs.find((p) => p.id === packId)
