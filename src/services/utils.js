export default {
  rand,
  randomLetters,
  randomDigits,
  log,
  funcExists,
  stringPropertyExists,
  replaceAll,
  isDateValid
}

function rand (min, max) {
  return min + Math.floor((max - min) * Math.random())
}

function randomDigits (length) {
  let result = ''
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10)
  }
  return result
}

function randomLetters (length) {
  let result = ''
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const charactersLength = characters.length
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return result
}

function log (text, argument = '') {
  console.log(text, argument)
}

function funcExists (functionToCheck) {
  return functionToCheck && Object.prototype.toString.call(functionToCheck) === '[object Function]'
}

function stringPropertyExists (prop) {
  return prop && typeof prop === 'string'
}

function replaceAll (text, key, replacement) {
  const regexp = String.raw`\$\{` + key + String.raw`\}`
  /* eslint no-template-curly-in-string: "error" */
  return text.replace(new RegExp(regexp, 'g'), replacement)
}

function isDateValid (dateString) {
  // Parse the date parts to integers
  const parts = dateString.split('-')
  const year = Number.parseInt(parts[0], 10)
  const month = Number.parseInt(parts[1], 10)
  const day = Number.parseInt(parts[2], 10)

  // Check the ranges of month and year
  if (year < 1000 || year > 3000 || month === 0 || month > 12) {
    return false
  }
  const monthLength = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  // Adjust for leap years
  if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) {
    monthLength[1] = 29
  }

  // Check the range of the day
  return day > 0 && day <= monthLength[month - 1]
}
