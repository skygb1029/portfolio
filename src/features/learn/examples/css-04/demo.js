const toggle = document.querySelector('#theme')
toggle.addEventListener('click', () => {
  const dark = document.body.dataset.theme !== 'dark'
  document.body.dataset.theme = dark ? 'dark' : 'light'
  toggle.setAttribute('aria-pressed', String(dark))
})
