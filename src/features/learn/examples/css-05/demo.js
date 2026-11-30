const report = document.querySelector('#report')
const mode = document.querySelector('#mode')
const success = document.querySelector('#success')
mode.addEventListener('change', () => { report.dataset.mode = mode.value })
success.addEventListener('change', () => {
  report.querySelector('.notice').classList.toggle('is-success', success.checked)
})
