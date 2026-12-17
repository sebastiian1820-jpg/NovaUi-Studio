/* NovaUI Studio — Canvas Renderer, Drag/Resize & Smart Guides */

window.NovaRenderer = (function () {
  const SHADOW_MAP = {
    none: "none",
    sm: "0 2px 8px rgba(15, 23, 42, 0.08)",
    md: "0 8px 20px rgba(15, 23, 42, 0.14)",
    lg: "0 16px 32px rgba(79, 70, 229, 0.25)"
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderElementContent(el) {
    const align = el.align || "left";
    const textAlign = align === "center" ? "center" : align === "right" ? "right" : "left";

    switch (el.type) {
      case "card":
        return `
          <div style="width:100%;height:100%;padding:18px;display:flex;flex-direction:column;justify-content:center;gap:6px;text-align:${textAlign}">
            ${el.subtext ? `<div style="font-size:12px;opacity:0.8;font-weight:500">${escapeHtml(el.subtext)}</div>` : ""}
            <div style="font-size:${el.fontSize || 18}px;font-weight:${el.fontWeight || 700};line-height:1.15">${escapeHtml(el.text)}</div>
          </div>`;

      case "list_tile":
        return `
          <div style="width:100%;height:100%;padding:0 14px;display:flex;align-items:center;gap:12px;text-align:left">
            <div style="width:38px;height:38px;border-radius:12px;background:rgba(99,102,241,0.12);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${escapeHtml(el.icon || "★")}</div>
            <div style="min-width:0;flex:1">
              <div style="font-size:${el.fontSize || 14}px;font-weight:${el.fontWeight || 600};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(el.text)}</div>
              ${el.subtext ? `<div style="font-size:12px;color:#64748B;margin-top:2px">${escapeHtml(el.subtext)}</div>` : ""}
            </div>
            <span style="color:#94A3B8;font-size:16px">›</span>
          </div>`;

      case "appbar":
        return `
          <div style="width:100%;height:100%;padding:0 18px;display:flex;align-items:center;justify-content:${align === "center" ? "center" : "space-between"}">
            <span style="font-size:${el.fontSize || 17}px;font-weight:${el.fontWeight || 700}">${escapeHtml(el.text)}</span>
          </div>`;

      case "bottom_nav": {
        const items = String(el.text || "Inicio|Actividad|Perfil").split("|").map((s) => s.trim()).filter(Boolean);
        const accent = el.accentColor || "#4F46E5";
        return `
          <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:space-around;padding-bottom:10px">
            ${items.map((label, i) => `
              <div style="display:flex;flex-direction:column;align-items:center;gap:3px;color:${i === 0 ? accent : el.color || "#64748B"};font-size:${el.fontSize || 11}px;font-weight:${i === 0 ? "700" : "500"}">
                <span style="font-size:16px">${i === 0 ? "⌂" : i === 1 ? "◷" : "◉"}</span>
                <span>${escapeHtml(label)}</span>
              </div>
            `).join("")}
          </div>`;
      }

      case "input":
        return `
          <div style="width:100%;height:100%;padding:0 14px;display:flex;align-items:center;font-size:${el.fontSize || 14}px;color:${el.color || "#64748B"};text-align:${textAlign}">
            ${escapeHtml(el.text)}
          </div>`;

      case "toggle": {
        const on = Boolean(el.checked);
        const accent = el.accentColor || "#10B981";
        return `
          <div style="width:100%;height:100%;padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-size:${el.fontSize || 13}px;font-weight:${el.fontWeight || 500}">
            <span>${escapeHtml(el.text)}</span>
            <span style="width:42px;height:24px;border-radius:999px;background:${on ? accent : "#CBD5E1"};position:relative;display:inline-block">
              <span style="position:absolute;top:3px;left:${on ? 21 : 3}px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.2)"></span>
            </span>
          </div>`;
      }

      case "progress": {
        const val = Math.max(0, Math.min(100, Number(el.value ?? 65)));
        const accent = el.accentColor || "#10B981";
        return `
          <div style="width:100%;height:100%;padding:0 4px;display:flex;align-items:center;gap:8px">
            <div style="flex:1;height:10px;border-radius:999px;background:${el.fill || "#E2E8F0"};overflow:hidden">
              <div style="width:${val}%;height:100%;background:${accent};border-radius:999px"></div>
            </div>
            <span style="font-size:${el.fontSize || 11}px;font-weight:700;color:${el.color || "#0F172A"}">${val}%</span>
          </div>`;
      }

      case "chart": {
        const bars = [42, 74, 55, 92, 63, 48, 81];
        const days = ["L", "M", "X", "J", "V", "S", "D"];
        const accent = el.accentColor || "#4F46E5";
        return `
          <div style="width:100%;height:100%;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between">
            <div style="font-size:${el.fontSize || 13}px;font-weight:${el.fontWeight || 700};text-align:left">${escapeHtml(el.text || "Métrica semanal")}</div>
            <div style="flex:1;display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding-top:12px">
              ${bars.map((b, i) => `
                <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end">
                  <div style="width:100%;max-width:24px;height:${b}%;background:${i === 3 ? accent : accent + "55"};border-radius:6px 6px 2px 2px"></div>
                  <span style="font-size:10px;color:#64748B;font-weight:600">${days[i]}</span>
                </div>
              `).join("")}
            </div>
          </div>`;
      }

      case "image":
        return `
          <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg, rgba(148,163,184,0.22), rgba(99,102,241,0.16))">
            <span style="font-size:28px;opacity:0.65">🖼</span>
            <span style="font-size:${el.fontSize || 13}px;font-weight:${el.fontWeight || 600};opacity:0.8">${escapeHtml(el.text || "Imagen")}</span>
          </div>`;

      default:
        return `
          <div style="width:100%;height:100%;padding:4px 8px;display:flex;align-items:center;justify-content:${align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start"};text-align:${textAlign};font-size:${el.fontSize || 14}px;font-weight:${el.fontWeight || 500};line-height:1.25">
            ${escapeHtml(el.text || "")}
          </div>`;
    }
  }

  function applyElementStyles(dom, el) {
    dom.style.left = `${el.x}px`;
    dom.style.top = `${el.y}px`;
    dom.style.width = `${el.width}px`;
    dom.style.height = `${el.height}px`;
    dom.style.background = el.type === "progress" ? "transparent" : (el.fill || "transparent");
    dom.style.color = el.color || "#0F172A";
    dom.style.borderRadius = `${el.radius ?? 0}px`;
    dom.style.border = el.strokeWidth > 0 && el.stroke && el.stroke !== "transparent"
      ? `${el.strokeWidth}px solid ${el.stroke}`
      : "none";
    dom.style.opacity = String(el.opacity ?? 1);
    dom.style.boxShadow = SHADOW_MAP[el.shadow || "none"] || "none";
    dom.style.display = el.visible === false ? "none" : "flex";
    if (el.locked) dom.classList.add("locked");
  }

  function renderArtboard(artboard, screen, options = {}) {
    const device = NovaState.getDevice();
    artboard.style.width = `${device.width}px`;
    artboard.style.height = `${device.height}px`;
    artboard.style.background = screen.backgroundColor || "#FFFFFF";
    artboard.classList.toggle("show-grid", Boolean(!options.prototype && NovaState.state.showGrid));
    artboard.innerHTML = "";

    const notch = document.getElementById("device-notch");
    if (notch && !options.prototype) {
      notch.style.display = device.hasNotch ? "block" : "none";
    }

    screen.elements.forEach((el) => {
      if (options.prototype && el.visible === false) return;
      const dom = document.createElement("div");
      dom.className = "canvas-el";
      dom.dataset.id = el.id;
      applyElementStyles(dom, el);
      dom.innerHTML = renderElementContent(el);

      if (options.prototype) {
        if (el.action && el.action.type === "navigate" && el.action.targetScreenId) {
          dom.classList.add("interactive");
          dom.title = "Toca para navegar";
          dom.addEventListener("click", () => options.onAction?.(el));
        }
      } else {
        if (NovaState.state.selectedElementId === el.id) {
          dom.classList.add("selected");
          ["nw", "ne", "sw", "se"].forEach((dir) => {
            const handle = document.createElement("div");
            handle.className = "resize-handle";
            handle.dataset.dir = dir;
            handle.dataset.id = el.id;
            dom.appendChild(handle);
          });
        }
      }

      artboard.appendChild(dom);
    });
  }

  function renderGuideLines(lines) {
    const container = document.getElementById("smart-guides");
    if (!container) return;
    container.innerHTML = "";
    lines.forEach((l) => {
      const div = document.createElement("div");
      div.className = "smart-guide-line";
      if (l.axis === "x") {
        div.style.left = `${l.pos + 48}px`;
        div.style.top = "48px";
        div.style.width = "1px";
        div.style.height = `${NovaState.getDevice().height}px`;
      } else {
        div.style.top = `${l.pos + 48}px`;
        div.style.left = "48px";
        div.style.height = "1px";
        div.style.width = `${NovaState.getDevice().width}px`;
      }
      container.appendChild(div);
    });
  }

  return {
    escapeHtml,
    renderElementContent,
    renderArtboard,
    renderGuideLines
  };
})();
