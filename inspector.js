/* NovaUI Studio — Context-Aware Properties Inspector */

window.NovaInspector = (function () {
  function render(onChange) {
    const body = document.getElementById("inspector-body");
    const badge = document.getElementById("inspector-type-badge");
    const title = document.getElementById("inspector-title");
    const el = NovaState.getSelectedElement();
    const screen = NovaState.getActiveScreen();

    if (!el) {
      title.textContent = screen.name;
      badge.textContent = "Pantalla";
      body.innerHTML = `
        <div class="inspector-section">
          <div class="inspector-section-title">Configuración de pantalla</div>
          <div class="field">
            <label>Nombre de pantalla</label>
            <input type="text" id="inp-screen-name" value="${NovaRenderer.escapeHtml(screen.name)}" />
          </div>
          <div class="field">
            <label>Color de fondo</label>
            <input type="color" id="inp-screen-bg" value="${normalizeHex(screen.backgroundColor || "#FFFFFF")}" />
          </div>
        </div>
        <div class="inspector-section">
          <div class="inspector-section-title">Resumen</div>
          <p class="muted">Elementos en pantalla: <strong>${screen.elements.length}</strong><br>
          Dispositivo: <strong>${NovaState.getDevice().name}</strong> (${NovaState.getDevice().width}×${NovaState.getDevice().height}px)</p>
          <p class="muted">Selecciona un elemento en el lienzo o en el panel de Capas para editar sus propiedades, estilo e interactividad.</p>
        </div>
      `;

      body.querySelector("#inp-screen-name").addEventListener("input", (e) => {
        screen.name = e.target.value;
        NovaState.saveToStorage();
        onChange(false);
      });
      body.querySelector("#inp-screen-bg").addEventListener("input", (e) => {
        screen.backgroundColor = e.target.value;
        NovaState.saveToStorage();
        onChange(false);
      });
      return;
    }

    title.textContent = el.name;
    badge.textContent = el.type;

    const screenOptions = NovaState.project.screens
      .map((s) => `<option value="${s.id}" ${el.action?.targetScreenId === s.id ? "selected" : ""}>${NovaRenderer.escapeHtml(s.name)}</option>`)
      .join("");

    body.innerHTML = `
      <div class="inspector-section">
        <div class="inspector-section-title">Identidad y posición</div>
        <div class="field">
          <label>Nombre de capa</label>
          <input type="text" data-prop="name" value="${NovaRenderer.escapeHtml(el.name)}" />
        </div>
        <div class="field-grid-2">
          <div class="field"><label>X (px)</label><input type="number" data-prop="x" data-num="1" value="${Math.round(el.x)}" /></div>
          <div class="field"><label>Y (px)</label><input type="number" data-prop="y" data-num="1" value="${Math.round(el.y)}" /></div>
          <div class="field"><label>Ancho</label><input type="number" data-prop="width" data-num="1" min="16" value="${Math.round(el.width)}" /></div>
          <div class="field"><label>Alto</label><input type="number" data-prop="height" data-num="1" min="16" value="${Math.round(el.height)}" /></div>
        </div>
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Contenido</div>
        <div class="field">
          <label>Texto principal</label>
          <input type="text" data-prop="text" value="${NovaRenderer.escapeHtml(el.text || "")}" />
        </div>
        ${("subtext" in el || el.type === "card" || el.type === "list_tile") ? `
        <div class="field">
          <label>Subtítulo / Etiqueta</label>
          <input type="text" data-prop="subtext" value="${NovaRenderer.escapeHtml(el.subtext || "")}" />
        </div>` : ""}
        ${el.type === "progress" ? `
        <div class="field">
          <label>Porcentaje (0–100)</label>
          <input type="number" data-prop="value" data-num="1" min="0" max="100" value="${Number(el.value ?? 65)}" />
        </div>` : ""}
        ${el.type === "toggle" ? `
        <label class="inline-check">
          <input type="checkbox" data-prop="checked" ${el.checked ? "checked" : ""} />
          Estado activado (ON)
        </label>` : ""}
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Apariencia</div>
        <div class="field-grid-2">
          <div class="field">
            <label>Relleno</label>
            <input type="color" data-prop="fill" value="${normalizeHex(el.fill)}" />
          </div>
          <div class="field">
            <label>Color texto</label>
            <input type="color" data-prop="color" value="${normalizeHex(el.color)}" />
          </div>
          <div class="field">
            <label>Borde color</label>
            <input type="color" data-prop="stroke" value="${normalizeHex(el.stroke)}" />
          </div>
          <div class="field">
            <label>Grosor borde</label>
            <input type="number" data-prop="strokeWidth" data-num="1" min="0" max="12" step="0.5" value="${el.strokeWidth ?? 0}" />
          </div>
          <div class="field">
            <label>Radio esquina</label>
            <input type="number" data-prop="radius" data-num="1" min="0" max="999" value="${el.radius ?? 0}" />
          </div>
          <div class="field">
            <label>Opacidad</label>
            <input type="number" data-prop="opacity" data-num="1" min="0.1" max="1" step="0.05" value="${el.opacity ?? 1}" />
          </div>
        </div>
        <div class="field">
          <label>Sombra / Elevación</label>
          <select data-prop="shadow">
            <option value="none" ${el.shadow === "none" ? "selected" : ""}>Sin sombra</option>
            <option value="sm" ${el.shadow === "sm" ? "selected" : ""}>Suave (SM)</option>
            <option value="md" ${el.shadow === "md" ? "selected" : ""}>Media (MD)</option>
            <option value="lg" ${el.shadow === "lg" ? "selected" : ""}>Elevada (LG)</option>
          </select>
        </div>
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Tipografía</div>
        <div class="field-grid-2">
          <div class="field"><label>Tamaño (px)</label><input type="number" data-prop="fontSize" data-num="1" min="8" max="64" value="${el.fontSize || 14}" /></div>
          <div class="field">
            <label>Peso</label>
            <select data-prop="fontWeight">
              <option value="400" ${String(el.fontWeight) === "400" ? "selected" : ""}>Regular (400)</option>
              <option value="500" ${String(el.fontWeight) === "500" ? "selected" : ""}>Medium (500)</option>
              <option value="600" ${String(el.fontWeight) === "600" ? "selected" : ""}>SemiBold (600)</option>
              <option value="700" ${String(el.fontWeight) === "700" ? "selected" : ""}>Bold (700)</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>Alineación</label>
          <select data-prop="align">
            <option value="left" ${el.align === "left" ? "selected" : ""}>Izquierda</option>
            <option value="center" ${el.align === "center" ? "selected" : ""}>Centro</option>
            <option value="right" ${el.align === "right" ? "selected" : ""}>Derecha</option>
          </select>
        </div>
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Interactividad / Prototipo</div>
        <div class="field">
          <label>Al tocar (onTap)</label>
          <select id="inp-action-target">
            <option value="">Sin acción</option>
            ${screenOptions}
          </select>
        </div>
        <div class="field">
          <label>Transición</label>
          <select id="inp-action-transition">
            <option value="slide" ${el.action?.transition === "slide" ? "selected" : ""}>Deslizar (Slide)</option>
            <option value="fade" ${el.action?.transition === "fade" ? "selected" : ""}>Fundido (Fade)</option>
          </select>
        </div>
      </div>

      <div class="inspector-section">
        <div class="field-grid-2">
          <button id="btn-insp-duplicate" class="ghost-btn">Duplicar</button>
          <button id="btn-insp-delete" class="danger-btn">Eliminar</button>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-prop]").forEach((input) => {
      const eventName = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(eventName, () => {
        const prop = input.dataset.prop;
        let val = input.type === "checkbox" ? input.checked : input.value;
        if (input.dataset.num === "1") val = Number(val);
        NovaState.updateElement(el.id, { [prop]: val }, false);
        onChange(true);
      });
    });

    const targetSel = body.querySelector("#inp-action-target");
    const transSel = body.querySelector("#inp-action-transition");
    const updateAction = () => {
      if (!targetSel.value) {
        NovaState.updateElement(el.id, { action: null }, true);
      } else {
        NovaState.updateElement(el.id, {
          action: { type: "navigate", targetScreenId: targetSel.value, transition: transSel.value }
        }, true);
      }
      onChange(false);
    };
    targetSel.addEventListener("change", updateAction);
    transSel.addEventListener("change", updateAction);

    body.querySelector("#btn-insp-duplicate").addEventListener("click", () => {
      NovaState.duplicateElement(el.id);
      onChange(false);
    });
    body.querySelector("#btn-insp-delete").addEventListener("click", () => {
      NovaState.deleteElement(el.id);
      onChange(false);
    });
  }

  function normalizeHex(val) {
    if (!val || val === "transparent") return "#ffffff";
    if (/^#[0-9a-fA-F]{6}$/.test(val)) return val;
    return "#4f46e5";
  }

  return { render };
})();
