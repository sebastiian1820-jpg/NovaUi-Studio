/* NovaUI Studio — Main Application Controller */

(function () {
  let activeExportFormat = "novaui-json";
  let lastImportAnalysis = null;
  let dragCtx = null;

  function toast(msg, type = "info") {
    const box = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function renderComponentsCatalog(filter = "") {
    const container = document.getElementById("components-catalog");
    const q = filter.trim().toLowerCase();
    container.innerHTML = "";

    NovaComponents.CATALOG.forEach((group) => {
      const items = group.items.filter((i) => !q || i.label.toLowerCase().includes(q) || i.type.includes(q));
      if (items.length === 0) return;
      const title = document.createElement("div");
      title.className = "comp-category-title";
      title.textContent = group.category;
      container.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "components-grid";
      items.forEach((item) => {
        const btn = document.createElement("button");
        btn.className = "component-card";
        btn.innerHTML = `<span class="component-icon">${item.icon}</span><span>${item.label}</span>`;
        btn.addEventListener("click", () => {
          const clone = NovaState.deepClone(item.defaults);
          clone.type = item.type;
          const dev = NovaState.getDevice();
          clone.width = Math.min(clone.width, dev.width);
          clone.x = Math.max(0, Math.min(clone.x, dev.width - clone.width));
          NovaState.addElement(clone, true);
          renderAll();
          toast(`Añadido: ${item.label}`, "success");
        });
        grid.appendChild(btn);
      });
      container.appendChild(grid);
    });
  }

  function renderLayersList() {
    const list = document.getElementById("layers-list");
    const screen = NovaState.getActiveScreen();
    list.innerHTML = "";

    [...screen.elements].reverse().forEach((el) => {
      const li = document.createElement("li");
      li.className = `layer-item ${NovaState.state.selectedElementId === el.id ? "selected" : ""}`;
      li.innerHTML = `
        <div class="layer-item-name">
          <span>${el.visible === false ? "○" : "◆"}</span>
          <span class="truncate">${NovaRenderer.escapeHtml(el.name)}</span>
        </div>
        <div class="layer-actions">
          <button data-act="up" title="Subir capa">↑</button>
          <button data-act="down" title="Bajar capa">↓</button>
          <button data-act="eye" title="Mostrar/Ocultar">${el.visible === false ? "🙈" : "👁"}</button>
          <button data-act="lock" title="Bloquear">${el.locked ? "🔒" : "🔓"}</button>
        </div>
      `;
      li.addEventListener("click", (e) => {
        const actBtn = e.target.closest("button[data-act]");
        if (actBtn) {
          e.stopPropagation();
          const act = actBtn.dataset.act;
          if (act === "up") NovaState.moveElementOrder(el.id, 1);
          if (act === "down") NovaState.moveElementOrder(el.id, -1);
          if (act === "eye") NovaState.updateElement(el.id, { visible: el.visible === false }, true);
          if (act === "lock") NovaState.updateElement(el.id, { locked: !el.locked }, true);
          renderAll();
          return;
        }
        NovaState.state.selectedElementId = el.id;
        renderAll();
      });
      list.appendChild(li);
    });
  }

  function renderScreensList() {
    const list = document.getElementById("screens-list");
    list.innerHTML = "";

    NovaState.project.screens.forEach((s) => {
      const li = document.createElement("li");
      li.className = `screen-item ${NovaState.state.activeScreenId === s.id ? "active" : ""}`;
      li.innerHTML = `
        <span class="truncate">📱 ${NovaRenderer.escapeHtml(s.name)} <span class="muted">(${s.elements.length})</span></span>
        <div class="layer-actions">
          <button data-del="${s.id}" title="Eliminar pantalla">×</button>
        </div>
      `;
      li.addEventListener("click", (e) => {
        if (e.target.dataset.del) {
          e.stopPropagation();
          if (NovaState.deleteScreen(e.target.dataset.del)) {
            renderAll();
            toast("Pantalla eliminada");
          } else {
            toast("Debe quedar al menos una pantalla", "error");
          }
          return;
        }
        NovaState.state.activeScreenId = s.id;
        NovaState.state.selectedElementId = null;
        renderAll();
      });
      list.appendChild(li);
    });

    const tplGrid = document.getElementById("templates-grid");
    tplGrid.innerHTML = "";
    NovaComponents.TEMPLATES.forEach((tpl) => {
      const btn = document.createElement("button");
      btn.className = "template-card";
      btn.innerHTML = `<strong>+ ${tpl.name}</strong><span>${tpl.desc}</span>`;
      btn.addEventListener("click", () => {
        NovaState.addScreen(tpl.name, tpl.backgroundColor, tpl.elements);
        renderAll();
        toast(`Plantilla "${tpl.name}" creada`, "success");
      });
      tplGrid.appendChild(btn);
    });
  }

  function applyZoom() {
    const stage = document.getElementById("canvas-stage");
    stage.style.transform = `scale(${NovaState.state.zoom})`;
    document.getElementById("zoom-label").textContent = `${Math.round(NovaState.state.zoom * 100)}%`;
  }

  function renderAll(skipInspector = false) {
    const screen = NovaState.getActiveScreen();
    document.getElementById("project-name-input").value = NovaState.project.name;
    document.getElementById("device-preset").value = NovaState.project.devicePreset;
    document.getElementById("status-screen-info").textContent =
      `Pantalla: ${screen.name} • ${screen.elements.length} elementos`;

    NovaRenderer.renderArtboard(document.getElementById("artboard"), screen);
    renderLayersList();
    renderScreensList();
    applyZoom();
    if (!skipInspector) {
      NovaInspector.render((keepInspector) => renderAll(keepInspector));
    }
  }

  function bindCanvasInteractions() {
    const artboard = document.getElementById("artboard");

    artboard.addEventListener("mousedown", (e) => {
      const handle = e.target.closest(".resize-handle");
      const elNode = e.target.closest(".canvas-el");

      if (!elNode) {
        NovaState.state.selectedElementId = null;
        renderAll();
        return;
      }

      const id = elNode.dataset.id;
      const el = NovaState.getActiveScreen().elements.find((item) => item.id === id);
      if (!el) return;

      NovaState.state.selectedElementId = id;
      if (el.locked) {
        renderAll();
        return;
      }

      NovaState.pushHistory();
      dragCtx = {
        mode: handle ? "resize" : "move",
        dir: handle?.dataset.dir || null,
        id,
        startX: e.clientX,
        startY: e.clientY,
        origX: el.x,
        origY: el.y,
        origW: el.width,
        origH: el.height
      };
      renderAll();
      e.preventDefault();
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragCtx) return;
      const scale = NovaState.state.zoom || 1;
      const dx = (e.clientX - dragCtx.startX) / scale;
      const dy = (e.clientY - dragCtx.startY) / scale;
      const snap = (v) => NovaState.state.snapToGrid ? Math.round(v / NovaState.state.gridSize) * NovaState.state.gridSize : Math.round(v);
      const dev = NovaState.getDevice();
      const guides = [];

      if (dragCtx.mode === "move") {
        let nx = snap(dragCtx.origX + dx);
        let ny = snap(dragCtx.origY + dy);

        // Smart center alignment guide
        const elCenterX = nx + dragCtx.origW / 2;
        if (Math.abs(elCenterX - dev.width / 2) < 6) {
          nx = Math.round(dev.width / 2 - dragCtx.origW / 2);
          guides.push({ axis: "x", pos: dev.width / 2 });
        }
        NovaState.updateElement(dragCtx.id, { x: nx, y: ny }, false);
      } else {
        let { origX: x, origY: y, origW: w, origH: h } = dragCtx;
        if (dragCtx.dir.includes("e")) w = Math.max(20, snap(w + dx));
        if (dragCtx.dir.includes("s")) h = Math.max(20, snap(h + dy));
        if (dragCtx.dir.includes("w")) {
          const nw = Math.max(20, snap(w - dx));
          x = x + (w - nw);
          w = nw;
        }
        if (dragCtx.dir.includes("n")) {
          const nh = Math.max(20, snap(h - dy));
          y = y + (h - nh);
          h = nh;
        }
        NovaState.updateElement(dragCtx.id, { x, y, width: w, height: h }, false);
      }

      NovaRenderer.renderGuideLines(guides);
      NovaRenderer.renderArtboard(artboard, NovaState.getActiveScreen());
    });

    window.addEventListener("mouseup", () => {
      if (!dragCtx) return;
      dragCtx = null;
      NovaRenderer.renderGuideLines([]);
      renderAll();
    });
  }

  function updateExportPreview() {
    const scope = document.getElementById("export-scope").value;
    const res = NovaExporters.generate(activeExportFormat, scope);
    document.getElementById("export-filename").textContent = res.filename;
    document.getElementById("export-code-output").value = res.content;
    return res;
  }

  function renderTokensEditor() {
    const body = document.getElementById("tokens-editor-body");
    const colors = NovaState.project.tokens.colors;
    body.innerHTML = `
      <div class="field-grid-2">
        ${Object.entries(colors).map(([k, v]) => `
          <div class="field">
            <label>${k}</label>
            <input type="color" data-token-color="${k}" value="${v}" />
          </div>
        `).join("")}
      </div>
      <div class="field-grid-2" style="margin-top:12px">
        <div class="field">
          <label>Tamaño base tipografía (px)</label>
          <input type="number" id="tok-base-size" value="${NovaState.project.tokens.typography.baseSize}" />
        </div>
        <div class="field">
          <label>Radio global (px)</label>
          <input type="number" id="tok-base-radius" value="${NovaState.project.tokens.spacing.radius}" />
        </div>
      </div>
    `;
  }

  function bindUI() {
    // Tabs
    document.querySelectorAll(".panel-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".panel-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
      });
    });

    document.getElementById("component-search").addEventListener("input", (e) => {
      renderComponentsCatalog(e.target.value);
    });

    document.getElementById("project-name-input").addEventListener("input", (e) => {
      NovaState.project.name = e.target.value;
      NovaState.saveToStorage();
    });

    document.getElementById("device-preset").addEventListener("change", (e) => {
      NovaState.project.devicePreset = e.target.value;
      NovaState.saveToStorage();
      renderAll();
    });

    document.getElementById("btn-undo").addEventListener("click", () => {
      if (NovaState.undo()) { renderAll(); toast("Deshecho"); }
    });
    document.getElementById("btn-redo").addEventListener("click", () => {
      if (NovaState.redo()) { renderAll(); toast("Rehecho"); }
    });

    document.getElementById("btn-toggle-grid").addEventListener("click", (e) => {
      NovaState.state.showGrid = !NovaState.state.showGrid;
      e.currentTarget.classList.toggle("active", NovaState.state.showGrid);
      renderAll(true);
    });

    document.getElementById("btn-toggle-snap").addEventListener("click", (e) => {
      NovaState.state.snapToGrid = !NovaState.state.snapToGrid;
      e.currentTarget.classList.toggle("active", NovaState.state.snapToGrid);
    });

    document.getElementById("btn-zoom-in").addEventListener("click", () => {
      NovaState.state.zoom = Math.min(2, +(NovaState.state.zoom + 0.1).toFixed(2));
      applyZoom();
    });
    document.getElementById("btn-zoom-out").addEventListener("click", () => {
      NovaState.state.zoom = Math.max(0.35, +(NovaState.state.zoom - 0.1).toFixed(2));
      applyZoom();
    });
    document.getElementById("btn-zoom-fit").addEventListener("click", () => {
      NovaState.state.zoom = 0.85;
      applyZoom();
    });

    document.getElementById("btn-add-layer-rect").addEventListener("click", () => {
      NovaState.addElement({ type: "container", name: "Contenedor", x: 30, y: 120, width: 160, height: 100, fill: "#EEF2FF", stroke: "#C7D2FE", strokeWidth: 1, radius: 14, text: "" });
      renderAll();
    });

    document.getElementById("btn-add-screen").addEventListener("click", () => {
      NovaState.addScreen(`Pantalla ${NovaState.project.screens.length + 1}`);
      renderAll();
    });

    // Modals close
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.close).classList.add("hidden");
      });
    });

    // Export modal
    document.getElementById("btn-open-export").addEventListener("click", () => {
      document.getElementById("modal-export").classList.remove("hidden");
      updateExportPreview();
    });
    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".format-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeExportFormat = btn.dataset.format;
        updateExportPreview();
      });
    });
    document.getElementById("export-scope").addEventListener("change", updateExportPreview);
    document.getElementById("btn-copy-export").addEventListener("click", async () => {
      const code = document.getElementById("export-code-output").value;
      try {
        await navigator.clipboard.writeText(code);
        toast("Código copiado al portapapeles", "success");
      } catch (_) {
        document.getElementById("export-code-output").select();
        document.execCommand("copy");
        toast("Código copiado", "success");
      }
    });
    document.getElementById("btn-download-export").addEventListener("click", () => {
      const res = updateExportPreview();
      const blob = new Blob([res.content], { type: res.mime });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = res.filename;
      a.click();
      URL.revokeObjectURL(a.href);
      toast(`Descargado ${res.filename}`, "success");
    });

    // Import modal
    const importText = document.getElementById("import-text-input");
    const analysisBox = document.getElementById("import-analysis");
    const runAnalysis = () => {
      lastImportAnalysis = NovaImporters.parseContent(importText.value);
      analysisBox.classList.remove("hidden", "ok", "err");
      if (lastImportAnalysis.ok) {
        analysisBox.classList.add("ok");
        analysisBox.innerHTML = `<strong>✓ Detectado: ${lastImportAnalysis.format}</strong><br>${lastImportAnalysis.summary}`;
      } else {
        analysisBox.classList.add("err");
        analysisBox.innerHTML = `<strong>✕ Error:</strong> ${lastImportAnalysis.error}`;
      }
      return lastImportAnalysis;
    };

    document.getElementById("btn-open-import").addEventListener("click", () => {
      document.getElementById("modal-import").classList.remove("hidden");
    });
    document.getElementById("btn-browse-import").addEventListener("click", () => {
      document.getElementById("import-file-input").click();
    });
    document.getElementById("import-file-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        importText.value = reader.result;
        runAnalysis();
      };
      reader.readAsText(file);
    });
    const dz = document.getElementById("import-dropzone");
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("dragover"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("dragover");
      const file = e.dataTransfer.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { importText.value = reader.result; runAnalysis(); };
      reader.readAsText(file);
    });
    document.getElementById("btn-analyze-import").addEventListener("click", runAnalysis);
    document.getElementById("btn-confirm-import").addEventListener("click", () => {
      const res = runAnalysis();
      if (!res.ok) return;
      const mode = document.querySelector('input[name="import-mode"]:checked').value;
      NovaImporters.applyImport(res, mode);
      document.getElementById("modal-import").classList.add("hidden");
      renderAll();
      toast(`Importado correctamente (${res.format})`, "success");
    });

    // Tokens modal
    document.getElementById("btn-open-tokens").addEventListener("click", () => {
      renderTokensEditor();
      document.getElementById("modal-tokens").classList.remove("hidden");
    });
    document.getElementById("btn-apply-tokens").addEventListener("click", () => {
      document.querySelectorAll("[data-token-color]").forEach((inp) => {
        NovaState.project.tokens.colors[inp.dataset.tokenColor] = inp.value;
      });
      NovaState.project.tokens.typography.baseSize = Number(document.getElementById("tok-base-size").value || 14);
      NovaState.project.tokens.spacing.radius = Number(document.getElementById("tok-base-radius").value || 16);
      NovaState.saveToStorage();
      document.getElementById("modal-tokens").classList.add("hidden");
      toast("Tokens de diseño actualizados", "success");
    });
    document.getElementById("btn-export-tokens-quick").addEventListener("click", () => {
      document.getElementById("modal-tokens").classList.add("hidden");
      activeExportFormat = "design-tokens";
      document.getElementById("modal-export").classList.remove("hidden");
      updateExportPreview();
    });

    // Prototype
    document.getElementById("btn-play-prototype").addEventListener("click", () => NovaPrototype.open());
    document.getElementById("btn-proto-restart").addEventListener("click", () => NovaPrototype.restart());

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const sel = NovaState.getSelectedElement();

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (NovaState.undo()) renderAll();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        if (NovaState.redo()) renderAll();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d" && sel) {
        e.preventDefault();
        NovaState.duplicateElement(sel.id);
        renderAll();
      } else if ((e.key === "Delete" || e.key === "Backspace") && sel) {
        e.preventDefault();
        NovaState.deleteElement(sel.id);
        renderAll();
      } else if (sel && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const patch = {};
        if (e.key === "ArrowUp") patch.y = sel.y - step;
        if (e.key === "ArrowDown") patch.y = sel.y + step;
        if (e.key === "ArrowLeft") patch.x = sel.x - step;
        if (e.key === "ArrowRight") patch.x = sel.x + step;
        NovaState.updateElement(sel.id, patch, false);
        renderAll();
      }
    });
  }

  renderComponentsCatalog();
  bindCanvasInteractions();
  bindUI();
  renderAll();
})();
