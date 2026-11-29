const form = document.querySelector('#booking')
const status = document.querySelector('#form-status')
const fields = [document.querySelector('#email'), document.querySelector('#seats')]
const findError = field => document.getElementById(field.id + '-error')

function showMessage(field, message) {
  findError(field).textContent = message
  if (message) field.setAttribute('aria-invalid', 'true')
  else field.removeAttribute('aria-invalid')
}

form.addEventListener('submit', event => {
  event.preventDefault()
  const invalid = fields.filter(field => !field.validity.valid)
  for (const field of fields) {
    const message = field.id === 'email' ? '請填寫有效的 Email。' : '請輸入 1 到 8 的整數。'
    showMessage(field, invalid.includes(field) ? message : '')
  }
  status.textContent = invalid.length ? '請修正 ' + invalid.length + ' 個欄位。' : '資料驗證通過。'
  invalid[0]?.focus()
})

for (const field of fields) {
  field.addEventListener('input', () => {
    if (field.validity.valid) showMessage(field, '')
    status.textContent = ''
  })
}
