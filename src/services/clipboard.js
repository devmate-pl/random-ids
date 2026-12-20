
export default {
  copyToClipboard
}

function copyToClipboard (text) {
  const textarea = document.createElement('textarea')
  textarea.textContent = text
  document.body.append(textarea)

  const selection = document.getSelection()
  selection.removeAllRanges()

  textarea.select()
  document.execCommand('copy')
  selection.removeAllRanges()

  textarea.remove()
}
