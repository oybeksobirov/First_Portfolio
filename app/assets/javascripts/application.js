//= require jquery3
//= require popper
//= require bootstrap

import "bootstrap"
import "@popperjs/core"

document.addEventListener("turbo:load", () => {
    // Manually initialize dropdowns/collapse if needed
    const dropdowns = document.querySelectorAll('.dropdown-toggle')
    dropdowns.forEach(dropdown => {
      new bootstrap.Dropdown(dropdown)
    })
})