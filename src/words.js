//kiran shiwakoti
// A curated list of common 5-letter English words used as possible solutions.
export const WORD_LIST = [
  'APPLE', 'BRAVE', 'CRANE', 'DELTA', 'EAGLE', 'FROST', 'GHOST', 'HOUSE',
  'IVORY', 'JOKER', 'KNIFE', 'LEMON', 'MANGO', 'NORTH', 'OCEAN', 'PIANO',
  'QUEST', 'RIVER', 'STONE', 'TABLE', 'ULTRA', 'VIVID', 'WATER', 'YOUTH',
  'ZEBRA', 'ANGEL', 'BLAZE', 'CHESS', 'DREAM', 'EARTH', 'FLAME', 'GRAPE',
  'HONEY', 'INBOX', 'JUMBO', 'KARMA', 'LIGHT', 'MONEY', 'NOBLE', 'OLIVE',
  'PLANT', 'QUICK', 'ROBOT', 'SMILE', 'TIGER', 'UNITY', 'VOICE', 'WOMAN',
  'YIELD', 'ZONAL', 'AMBER', 'BROOM', 'CANDY', 'DRIFT', 'ELBOW', 'FAITH',
  'GLASS', 'HAPPY', 'IMAGE', 'JOLLY', 'KIOSK', 'LOYAL', 'MARSH', 'NIGHT',
  'OCCUR', 'PEACE', 'QUOTE', 'REACH', 'SHARP', 'TRUST', 'UNION', 'VALUE',
  'WORLD', 'YACHT', 'ZESTY', 'ABOUT', 'BUNCH', 'CABIN', 'DANCE',
  'EQUIP', 'FRESH', 'GRAND', 'HORSE', 'INPUT', 'JEANS', 'KETCH',
  'LEVEL', 'MAJOR', 'NOISE', 'OFFER', 'POINT', 'QUIRK', 'RADIO', 'SOUTH',
  'TEACH', 'UNCLE', 'VITAL', 'WRIST', 'YEAST', 'ZIPPY', 'AUDIO', 'BEACH',
  'CHILD', 'DEPTH', 'ENJOY', 'FLOOR', 'GUEST', 'HEART', 'INDEX', 'JOINT',
  'KNOWN', 'LOOSE', 'MOUTH', 'NURSE', 'ORBIT', 'PRIDE', 'QUALM', 'ROUND',
  'SUGAR', 'THUMB', 'URBAN', 'VALID', 'WITCH', 'YOUNG', 'ZONES',
]

export function getRandomWord() {
  const idx = Math.floor(Math.random() * WORD_LIST.length)
  return WORD_LIST[idx].toUpperCase()
}
