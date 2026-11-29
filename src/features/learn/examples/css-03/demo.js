const picker = document.querySelector('#width')
const slot = document.querySelector('.slot')
picker.addEventListener('change', () => slot.style.setProperty('--slot-width', picker.value + 'px'))
