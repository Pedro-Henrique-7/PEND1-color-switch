'use strict'

const buttonSwitchColor = document.getElementById('switch-color')

buttonSwitchColor.addEventListener('click', switchColor)

function switchColor() {
    const color = document.getElementById('color').value
    document.documentElement.style.setProperty('--bg-color', color)
}