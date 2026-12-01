// The browser runs this module directly so optimizers cannot change the TDZ example.
export function readDeclarations() {
  function readEarly() { return later }
  let block
  try {
    readEarly()
    block = '已讀取'
  } catch (error) {
    block = error instanceof ReferenceError ? 'ReferenceError' : '其他錯誤'
  }
  const before = String(earlyValue)
  var earlyValue
  let later = 3
  const object = { cups: 1 }
  object.cups++
  earlyValue = later
  return { var: before, let: block, const物件內容: object.cups, 賦值後: earlyValue }
}
