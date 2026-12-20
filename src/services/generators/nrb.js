import utils from '../utils.js'

export default {
  nrb,
  calculateProperControlNumber
}

function nrb (countryCode, bankId) {
  // 16 cyfr to więcej niż Number.MAX_SAFE_INTEGER, więc losowane jako tekst
  const randomlyGeneratedPart = utils.rand(1, 10) + utils.randomDigits(15)
  bankId = joinBankNumber(bankId)
  const controlNumber = calculateProperControlNumber(countryCode, bankId, randomlyGeneratedPart)
  return controlNumber + '' + bankId + '' + randomlyGeneratedPart
}

function calculateProperControlNumber (countryCode, bankId, randomlyGeneratedPart) {
  const baseControlNumber = '00'
  const tempNumber = bankId + randomlyGeneratedPart + countryCode + baseControlNumber
  const numberTranslated = translateLettersToNumbers(tempNumber)
  const mod = modulo(numberTranslated, 97)
  if (mod !== 1) {
    return (98 - mod) < 10 ? '0' + (98 - mod) : '' + (98 - mod)
  }
  return baseControlNumber
}

function translateLettersToNumbers (iban) {
  let sb = ''
  for (const ch in iban) {
    const chat = iban.codePointAt(ch)
    sb += chat < 64 ? iban[ch] : chat - 55
  }
  return sb
}

function modulo (dividend, divisor) {
  const partLength = 10
  while (dividend.length > partLength) {
    const part = dividend.slice(0, Math.max(0, partLength))
    dividend = (part % divisor) + dividend.slice(Math.max(0, partLength))
  }
  return dividend % divisor
}

function joinBankNumber (bankId) {
  return bankId.toString().length === 8 ? bankId : bankId + '000' + bankIdControlNumber(bankId)
}

function bankIdControlNumber (bankId) {
  const weights = [3, 9, 7, 1]
  bankId = bankId.toString().split('').map(Number)
  let sum = 0
  for (let i = 0; i < 4; i++) {
    sum = sum + (weights[i] * bankId[i])
  }
  const lastDigit = modulo(sum, 10)
  return lastDigit === 0 ? 0 : 10 - lastDigit
}
