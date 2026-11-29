const photo = document.querySelector('img')
const status = document.querySelector('#image-choice')
async function displaySource() {
  const source = photo.currentSrc
  if (!source) return
  const sample = new Image()
  sample.src = source
  try {
    await sample.decode()
    if (source === photo.currentSrc) status.textContent = '目前候選尺寸：' + sample.naturalWidth + 'w'
  } catch {
    if (source === photo.currentSrc) status.textContent = '圖片無法載入'
  }
}
photo.addEventListener('load', displaySource)
if (photo.complete) displaySource()
