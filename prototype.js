/* NovaUI Studio — Interactive Prototype Player */

window.NovaPrototype = (function () {
  let currentScreenId = null;

  function open() {
    currentScreenId = NovaState.getActiveScreen().id;
    document.getElementById("modal-prototype").classList.remove("hidden");
    renderCurrent();
  }

  function restart() {
    currentScreenId = NovaState.project.screens[0].id;
    renderCurrent();
  }

  function renderCurrent() {
    const screen = NovaState.project.screens.find((s) => s.id === currentScreenId) || NovaState.project.screens[0];
    const artboard = document.getElementById("proto-artboard");
    const label = document.getElementById("proto-screen-name");
    label.textContent = `Prototipo interactivo · ${screen.name}`;

    artboard.classList.remove("proto-fade-in");
    void artboard.offsetWidth;
    artboard.classList.add("proto-fade-in");

    NovaRenderer.renderArtboard(artboard, screen, {
      prototype: true,
      onAction(el) {
        if (el.action?.type === "navigate" && el.action.targetScreenId) {
          currentScreenId = el.action.targetScreenId;
          renderCurrent();
        }
      }
    });
  }

  return { open, restart };
})();
