import utils from '../utils.js'

export default {
  nip
}

function nip () {
  const nipStr = ('000000000' + utils.rand(0, 1_000_000_000).toString(10)).slice(-9)
  const weights = [6, 5, 7, 2, 3, 4, 5, 6, 7]
  let sum = 0; let i
  for (i = 0; i < weights.length; i += 1) {
    sum += weights[i] * (+nipStr.charAt(i))
  }
  sum = sum % 11
  // dla sumy 10 numer jest niepoprawny, trzeba wygenerować nowy
  return sum === 10 ? nip() : nipStr + sum.toString(10)
}
