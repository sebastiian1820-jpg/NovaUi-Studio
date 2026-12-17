/* NovaUI Studio — Universal Round-Trip Importer (JSON, Tokens, Figma-like, HTML, SVG) */

window.NovaImporters = (function () {
  function parseContent(rawText) {
    const text = String(rawText || "").trim();
    if (!text) {
      return { ok: false, error: "El contenido está vacío. Sube un archivo o pega código válido." };
    }

    // 1. JSON formats (NovaUI project, W3C Design Tokens, Figma-like simplified JSON)
    if (text.startsWith("{") || text.startsWith("[")) {
      try {
        const data = JSON.parse(text);

        // NovaUI native project schema
        if (data && Array.isArray(data.screens) && data.screens.length > 0) {
          const totalEls = data.screens.reduce((acc, s) => acc + (Array.isArray(s.elements) ? s.elements.length : 0), 0);
          return {
            ok: true,
            format: "NovaUI Project JSON (.novaui.json)",
            kind: "project",
            project: data,
            summary: `${data.screens.length} pantalla(s), ${totalEls} elemento(s) detectados. Re-importación sin pérdida.`
          };
        }

        // W3C Design Tokens
        if (data && data.color && typeof data.color === "object") {
          const colorCount = Object.keys(data.color).length;
          return {
            ok: true,
            format: "W3C Design Tokens (.tokens.json)",
            kind: "tokens",
            tokens: data,
            summary: `${colorCount} token(s) de color detectados. Se actualizará la paleta global.`
          };
        }

        // Figma-like simplified JSON (document.children or nodes array)
        const nodes = Array.isArray(data) ? data : (data.children || data.nodes || data.elements || null);
        if (Array.isArray(nodes) && nodes.length > 0) {
          const mapped = nodes.map((n, i) => ({
            id: NovaState.uid("el"),
            type: mapFigmaType(n.type),
            name: n.name || `Capa ${i + 1}`,
            x: Number(n.x ?? n.absoluteBoundingBox?.x ?? 24),
            y: Number(n.y ?? n.absoluteBoundingBox?.y ?? 60 + i * 56),
            width: Number(n.width ?? n.absoluteBoundingBox?.width ?? 220),
            height: Number(n.height ?? n.absoluteBoundingBox?.height ?? 44),
            text: n.characters || n.text || n.name || "",
            fill: n.fill || "#EEF2FF",
            color: n.color || "#0F172A",
            fontSize: Number(n.fontSize || 14),
            fontWeight: String(n.fontWeight || "500"),
            radius: Number(n.cornerRadius ?? n.radius ?? 10),
            stroke: n.stroke || "transparent",
            strokeWidth: Number(n.strokeWidth || 0),
            opacity: Number(n.opacity ?? 1),
            shadow: "none",
            align: "left",
            visible: true,
            locked: false
          }));
          return {
            ok: true,
            format: "JSON de nodos (estilo Figma/Penpot)",
            kind: "screen",
            screen: { id: NovaState.uid("scr"), name: data.name || "Importado JSON", backgroundColor: "#FFFFFF", elements: mapped },
            summary: `${mapped.length} capa(s) convertidas a componentes editables.`
          };
        }

        return { ok: false, error: "JSON válido, pero no coincide con NovaUI Project, W3C Tokens ni lista de nodos." };
      } catch (err) {
        return { ok: false, error: `Error de sintaxis JSON: ${err.message}` };
      }
    }

    // 2. SVG format
    if (text.includes("<svg")) {
      try {
        const doc = new DOMParser().parseFromString(text, "image/svg+xml");
        const rects = Array.from(doc.querySelectorAll("rect, circle, text"));
        const elements = [];
        let yFallback = 60;

        doc.querySelectorAll("g").forEach((g, idx) => {
          const rect = g.querySelector("rect");
          const label = g.querySelector("text");
          if (!rect && !label) return;
          const fillAttr = rect?.getAttribute("fill") || "transparent";
          elements.push({
            id: NovaState.uid("el"),
            type: g.getAttribute("data-type") || (label && !rect ? "text" : "container"),
            name: g.getAttribute("data-name") || `SVG Capa ${idx + 1}`,
            x: Number(rect?.getAttribute("x") || label?.getAttribute("x") || 20),
            y: Number(rect?.getAttribute("y") || yFallback),
            width: Number(rect?.getAttribute("width") || 200),
            height: Number(rect?.getAttribute("height") || 44),
            text: label ? label.textContent.trim() : "",
            fill: fillAttr === "none" ? "transparent" : fillAttr,
            color: label?.getAttribute("fill") || "#0F172A",
            fontSize: Number(label?.getAttribute("font-size") || 14),
            fontWeight: label?.getAttribute("font-weight") || "500",
            radius: Number(rect?.getAttribute("rx") || 8),
            stroke: rect?.getAttribute("stroke") === "none" ? "transparent" : (rect?.getAttribute("stroke") || "transparent"),
            strokeWidth: Number(rect?.getAttribute("stroke-width") || 0),
            opacity: Number(rect?.getAttribute("opacity") || 1),
            shadow: "none",
            align: label?.getAttribute("text-anchor") === "middle" ? "center" : "left",
            visible: true,
            locked: false
          });
          yFallback += 52;
        });

        if (elements.length === 0 && rects.length > 0) {
          rects.slice(0, 30).forEach((node, idx) => {
            if (node.tagName.toLowerCase() === "rect" && node.getAttribute("width") === "100%") return;
            elements.push({
              id: NovaState.uid("el"),
              type: node.tagName.toLowerCase() === "text" ? "text" : "container",
              name: `${node.tagName} ${idx + 1}`,
              x: Number(node.getAttribute("x") || node.getAttribute("cx") || 24),
              y: Number(node.getAttribute("y") || node.getAttribute("cy") || 60 + idx * 44),
              width: Number(node.getAttribute("width") || 160),
              height: Number(node.getAttribute("height") || 40),
              text: node.tagName.toLowerCase() === "text" ? node.textContent.trim() : "",
              fill: node.getAttribute("fill") === "none" ? "transparent" : (node.getAttribute("fill") || "#E2E8F0"),
              color: "#0F172A",
              fontSize: 14,
              fontWeight: "500",
              radius: Number(node.getAttribute("rx") || 6),
              stroke: "transparent",
              strokeWidth: 0,
              opacity: 1,
              shadow: "none",
              align: "left",
              visible: true,
              locked: false
            });
          });
        }

        if (elements.length === 0) {
          return { ok: false, error: "No se encontraron formas vectoriales editables dentro del SVG." };
        }

        return {
          ok: true,
          format: "SVG Vectorial (.svg)",
          kind: "screen",
          screen: { id: NovaState.uid("scr"), name: "Importado SVG", backgroundColor: "#FFFFFF", elements },
          summary: `${elements.length} elemento(s) vectoriales convertidos a capas editables.`
        };
      } catch (err) {
        return { ok: false, error: `No se pudo leer el SVG: ${err.message}` };
      }
    }

    // 3. HTML format
    if (text.includes("<") && text.includes(">")) {
      const doc = new DOMParser().parseFromString(text, "text/html");
      const nodes = Array.from(doc.querySelectorAll("[data-novaui-type], button, h1, h2, h3, p, input, img"));
      const elements = [];
      let yOffset = 68;

      nodes.slice(0, 40).forEach((node, idx) => {
        const tag = node.tagName.toLowerCase();
        const explicitType = node.getAttribute("data-novaui-type");
        const style = node.style;
        const type = explicitType || (tag === "button" ? "button" : tag === "input" ? "input" : tag.startsWith("h") ? "heading" : tag === "img" ? "image" : "text");
        elements.push({
          id: NovaState.uid("el"),
          type,
          name: `${type.toUpperCase()} ${idx + 1}`,
          x: parseFloat(style.left) || 24,
          y: parseFloat(style.top) || yOffset,
          width: parseFloat(style.width) || (type === "button" ? 220 : 340),
          height: parseFloat(style.height) || (tag.startsWith("h") ? 36 : 46),
          text: node.getAttribute("placeholder") || node.getAttribute("alt") || node.textContent.trim() || type,
          fill: style.backgroundColor || (type === "button" ? "#4F46E5" : type === "input" ? "#FFFFFF" : "transparent"),
          color: style.color || (type === "button" ? "#FFFFFF" : "#0F172A"),
          fontSize: parseFloat(style.fontSize) || (tag === "h1" ? 22 : 14),
          fontWeight: style.fontWeight || (tag.startsWith("h") || type === "button" ? "700" : "400"),
          radius: parseFloat(style.borderRadius) || (type === "button" || type === "input" ? 12 : 0),
          stroke: type === "input" ? "#CBD5E1" : "transparent",
          strokeWidth: type === "input" ? 1 : 0,
          opacity: 1,
          shadow: "none",
          align: style.justifyContent === "center" ? "center" : "left",
          visible: true,
          locked: false
        });
        yOffset += 60;
      });

      if (elements.length === 0) {
        return { ok: false, error: "No se encontraron elementos HTML compatibles (button, h1-h3, p, input, img)." };
      }

      const scrName = doc.querySelector("[data-novaui-screen]")?.getAttribute("data-novaui-screen") || "Importado HTML";
      return {
        ok: true,
        format: "HTML + CSS (.html)",
        kind: "screen",
        screen: { id: NovaState.uid("scr"), name: scrName, backgroundColor: "#FFFFFF", elements },
        summary: `${elements.length} elemento(s) HTML convertidos a interfaz editable.`
      };
    }

    return { ok: false, error: "Formato no reconocido. Usa .novaui.json, .tokens.json, JSON de nodos, .svg o .html." };
  }

  function mapFigmaType(raw) {
    const t = String(raw || "").toUpperCase();
    if (t.includes("TEXT")) return "text";
    if (t.includes("BUTTON")) return "button";
    if (t.includes("INPUT")) return "input";
    if (t.includes("IMAGE")) return "image";
    if (t.includes("FRAME") || t.includes("RECT")) return "container";
    return "card";
  }

  function applyImport(result, mode = "replace") {
    if (!result || !result.ok) return false;

    if (result.kind === "project") {
      if (mode === "merge") {
        NovaState.pushHistory();
        result.project.screens.forEach((s) => {
          const clone = NovaState.deepClone(s);
          clone.id = NovaState.uid("scr");
          NovaState.project.screens.push(clone);
        });
        NovaState.state.activeScreenId = NovaState.project.screens[NovaState.project.screens.length - 1].id;
        NovaState.saveToStorage();
      } else {
        NovaState.replaceProject(result.project);
      }
      return true;
    }

    if (result.kind === "tokens") {
      NovaState.pushHistory();
      Object.entries(result.tokens.color || {}).forEach(([k, v]) => {
        const val = typeof v === "string" ? v : v?.$value;
        if (val) NovaState.project.tokens.colors[k] = val;
      });
      NovaState.saveToStorage();
      return true;
    }

    if (result.kind === "screen") {
      if (mode === "merge") {
        NovaState.addScreen(result.screen.name, result.screen.backgroundColor, result.screen.elements);
      } else {
        NovaState.pushHistory();
        const active = NovaState.getActiveScreen();
        active.name = result.screen.name;
        active.backgroundColor = result.screen.backgroundColor;
        active.elements = result.screen.elements;
        NovaState.state.selectedElementId = null;
        NovaState.saveToStorage();
      }
      return true;
    }

    return false;
  }

  return { parseContent, applyImport };
})();
