import utils from '../utils.js'

export default {
  regon9, regon14
}

function regon9 () {
  const firstHalf = ('00000' + utils.rand(0, 100_000).toString(10)).slice(-5)
  const secondHalf = ('000' + utils.rand(0, 1000).toString(10)).slice(-3)
  const rawRegon = firstHalf + secondHalf
  const weights = [8, 9, 2, 3, 4, 5, 6, 7]
  let sum = 0; let i
  for (i = 0; i < weights.length; i += 1) {
    sum += weights[i] * (+rawRegon.charAt(i))
  }
  sum = (sum % 11) % 10
  return rawRegon + sum.toString(10)
}

function regon14 () {
  const firstHalf = regon9()
  const secondHalf = ('0000' + utils.rand(0, 10_000).toString(10)).slice(-4)
  const rawRegon = firstHalf + secondHalf
  const weights = [2, 4, 8, 5, 0, 9, 7, 3, 6, 1, 2, 4, 8]
  let sum = 0; let i
  for (i = 0; i < weights.length; i += 1) {
    sum += weights[i] * (+rawRegon.charAt(i))
  }
  sum = (sum % 11) % 10
  return rawRegon + sum.toString(10)
}
