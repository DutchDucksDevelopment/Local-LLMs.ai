const terminal = document.querySelector('.terminal');

function toggleFullScreen() {
    const isFullscreen = terminal.classList.toggle("is-fullscreen");
    toggle.textContent = isFullscreen ? "Restore size" : "Fullscreen";
    toggle.setAttribute("aria-pressed", String(isFullscreen));
}

function minimize() {
    terminal.remove()
}
