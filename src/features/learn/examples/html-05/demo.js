const dialog = document.querySelector('dialog')
const result = document.querySelector('#result')
const description = document.querySelector('#dialog-description')
let opener

for (const trigger of document.querySelectorAll('[data-open]')) {
  trigger.addEventListener('click', event => {
    opener = event.currentTarget
    dialog.returnValue = ''
    description.textContent = '即將' + opener.textContent + '。'
    dialog.showModal()
  })
}

dialog.addEventListener('close', () => {
  result.textContent = dialog.returnValue === 'confirm' ? opener.textContent + '：已確認' : '已取消封存'
  if (opener?.isConnected) opener.focus()
})
