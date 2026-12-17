/* NovaUI Studio — State Management, Multi-Screen, Tokens & Undo/Redo */

window.NovaState = (function () {
  const STORAGE_KEY = "novaui_studio_project_v1";

  const DEVICE_PRESETS = {
    iphone16pro: { name: "iPhone 16 Pro", width: 393, height: 852, hasNotch: true },
    iphonese: { name: "iPhone SE", width: 375, height: 667, hasNotch: false },
    pixel9: { name: "Pixel 9", width: 412, height: 915, hasNotch: true },
    galaxys24: { name: "Galaxy S24", width: 360, height: 780, hasNotch: true }
  };

  function uid(prefix = "el") {
    return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  }

  function createDefaultProject() {
    const homeId = "scr_home";
    const detailId = "scr_detail";
    const profileId = "scr_profile";

    return {
      schema: "novaui.project/1.0",
      name: "FinPay Móvil",
      updatedAt: new Date().toISOString(),
      devicePreset: "iphone16pro",
      tokens: {
        colors: {
          primary: "#4F46E5",
          secondary: "#0EA5E9",
          accent: "#10B981",
          background: "#F8FAFC",
          surface: "#FFFFFF",
          text: "#0F172A",
          muted: "#64748B",
          danger: "#EF4444"
        },
        typography: {
          fontFamily: "Inter, system-ui, sans-serif",
          baseSize: 14,
          headingWeight: "700"
        },
        spacing: {
          base: 8,
          radius: 16
        }
      },
      screens: [
        {
          id: homeId,
          name: "Inicio",
          backgroundColor: "#F8FAFC",
          elements: [
            {
              id: uid("el"), type: "appbar", name: "Barra Superior",
              x: 0, y: 40, width: 393, height: 58,
              text: "Hola, Sofía 👋", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 18, fontWeight: "700", radius: 0, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "card", name: "Tarjeta Balance",
              x: 20, y: 118, width: 353, height: 150,
              text: "$ 184,250.00", subtext: "Balance disponible · ARS",
              fill: "#4F46E5", color: "#FFFFFF", fontSize: 28, fontWeight: "700",
              radius: 22, stroke: "transparent", strokeWidth: 0, opacity: 1,
              shadow: "lg", align: "left", visible: true, locked: false,
              action: { type: "navigate", targetScreenId: detailId, transition: "slide" }
            },
            {
              id: uid("el"), type: "button", name: "Btn Transferir",
              x: 20, y: 288, width: 170, height: 48,
              text: "Transferir", fill: "#0F172A", color: "#FFFFFF",
              fontSize: 14, fontWeight: "600", radius: 14, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "sm", align: "center",
              visible: true, locked: false,
              action: { type: "navigate", targetScreenId: detailId, transition: "slide" }
            },
            {
              id: uid("el"), type: "button", name: "Btn Ingresar",
              x: 203, y: 288, width: 170, height: 48,
              text: "Ingresar", fill: "#FFFFFF", color: "#4F46E5",
              fontSize: 14, fontWeight: "600", radius: 14, stroke: "#4F46E5",
              strokeWidth: 1.5, opacity: 1, shadow: "none", align: "center",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "heading", name: "Título Actividad",
              x: 20, y: 358, width: 220, height: 28,
              text: "Movimientos recientes", fill: "transparent", color: "#0F172A",
              fontSize: 16, fontWeight: "700", radius: 0, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "list_tile", name: "Movimiento 1",
              x: 20, y: 396, width: 353, height: 68,
              text: "Supermercado Central", subtext: "Hoy · -$18,400",
              icon: "🛒", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 14, fontWeight: "600", radius: 16, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "sm", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "list_tile", name: "Movimiento 2",
              x: 20, y: 476, width: 353, height: 68,
              text: "Pago Freelance", subtext: "Ayer · +$95,000",
              icon: "💸", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 14, fontWeight: "600", radius: 16, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "sm", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "chart", name: "Resumen Semanal",
              x: 20, y: 562, width: 353, height: 158,
              text: "Gastos de la semana", fill: "#FFFFFF", color: "#0F172A",
              accentColor: "#4F46E5", fontSize: 13, fontWeight: "700",
              radius: 18, stroke: "#E2E8F0", strokeWidth: 1, opacity: 1,
              shadow: "sm", align: "left", visible: true, locked: false
            },
            {
              id: uid("el"), type: "bottom_nav", name: "Navegación Inferior",
              x: 0, y: 742, width: 393, height: 74,
              text: "Inicio|Actividad|Perfil", fill: "#FFFFFF", color: "#64748B",
              accentColor: "#4F46E5", fontSize: 11, fontWeight: "600",
              radius: 0, stroke: "#E2E8F0", strokeWidth: 1, opacity: 1,
              shadow: "none", align: "center", visible: true, locked: false,
              action: { type: "navigate", targetScreenId: profileId, transition: "fade" }
            }
          ]
        },
        {
          id: detailId,
          name: "Transferir",
          backgroundColor: "#F8FAFC",
          elements: [
            {
              id: uid("el"), type: "appbar", name: "Header Transferir",
              x: 0, y: 40, width: 393, height: 58,
              text: "← Nueva transferencia", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 17, fontWeight: "700", radius: 0, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false,
              action: { type: "navigate", targetScreenId: homeId, transition: "fade" }
            },
            {
              id: uid("el"), type: "input", name: "Input Alias",
              x: 20, y: 130, width: 353, height: 52,
              text: "Alias, CBU o email", fill: "#FFFFFF", color: "#64748B",
              fontSize: 14, fontWeight: "400", radius: 14, stroke: "#CBD5E1",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "input", name: "Input Monto",
              x: 20, y: 200, width: 353, height: 52,
              text: "$ 0.00", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 18, fontWeight: "700", radius: 14, stroke: "#CBD5E1",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "toggle", name: "Guardar Contacto",
              x: 20, y: 274, width: 353, height: 46,
              text: "Guardar en favoritos", checked: true,
              fill: "#FFFFFF", color: "#0F172A", accentColor: "#10B981",
              fontSize: 13, fontWeight: "500", radius: 12, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "button", name: "Confirmar Envío",
              x: 20, y: 350, width: 353, height: 52,
              text: "Confirmar transferencia", fill: "#4F46E5", color: "#FFFFFF",
              fontSize: 15, fontWeight: "700", radius: 14, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "md", align: "center",
              visible: true, locked: false,
              action: { type: "navigate", targetScreenId: homeId, transition: "fade" }
            }
          ]
        },
        {
          id: profileId,
          name: "Perfil",
          backgroundColor: "#F8FAFC",
          elements: [
            {
              id: uid("el"), type: "appbar", name: "Header Perfil",
              x: 0, y: 40, width: 393, height: 58,
              text: "Mi Perfil", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 18, fontWeight: "700", radius: 0, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "center",
              visible: true, locked: false,
              action: { type: "navigate", targetScreenId: homeId, transition: "fade" }
            },
            {
              id: uid("el"), type: "avatar", name: "Avatar Usuario",
              x: 152, y: 126, width: 90, height: 90,
              text: "SR", fill: "#4F46E5", color: "#FFFFFF",
              fontSize: 28, fontWeight: "700", radius: 999, stroke: "#FFFFFF",
              strokeWidth: 3, opacity: 1, shadow: "md", align: "center",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "heading", name: "Nombre Perfil",
              x: 40, y: 230, width: 313, height: 32,
              text: "Sofía Ramírez", fill: "transparent", color: "#0F172A",
              fontSize: 20, fontWeight: "700", radius: 0, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "none", align: "center",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "badge", name: "Plan Badge",
              x: 136, y: 268, width: 121, height: 28,
              text: "PRO VERIFICADO", fill: "#DCFCE7", color: "#15803D",
              fontSize: 11, fontWeight: "700", radius: 999, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "none", align: "center",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "list_tile", name: "Configuración",
              x: 20, y: 324, width: 353, height: 60,
              text: "Seguridad y biometría", subtext: "Face ID activado",
              icon: "🔐", fill: "#FFFFFF", color: "#0F172A",
              fontSize: 14, fontWeight: "600", radius: 14, stroke: "#E2E8F0",
              strokeWidth: 1, opacity: 1, shadow: "none", align: "left",
              visible: true, locked: false
            },
            {
              id: uid("el"), type: "button", name: "Volver Inicio",
              x: 20, y: 406, width: 353, height: 48,
              text: "Volver al inicio", fill: "#0F172A", color: "#FFFFFF",
              fontSize: 14, fontWeight: "600", radius: 14, stroke: "transparent",
              strokeWidth: 0, opacity: 1, shadow: "none", align: "center",
              visible: true, locked: false,
              action: { type: "navigate", targetScreenId: homeId, transition: "fade" }
            }
          ]
        }
      ]
    };
  }

  let state = {
    project: null,
    activeScreenId: null,
    selectedElementId: null,
    zoom: 0.85,
    showGrid: true,
    snapToGrid: true,
    gridSize: 8,
    history: [],
    future: []
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitial() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.screens) && parsed.screens.length > 0) {
          state.project = parsed;
          state.activeScreenId = parsed.screens[0].id;
          return;
        }
      }
    } catch (_) {
      // Fallback to default
    }
    state.project = createDefaultProject();
    state.activeScreenId = state.project.screens[0].id;
  }

  function saveToStorage() {
    try {
      state.project.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.project));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function pushHistory() {
    state.history.push(deepClone(state.project));
    if (state.history.length > 40) state.history.shift();
    state.future = [];
  }

  function undo() {
    if (state.history.length === 0) return false;
    state.future.push(deepClone(state.project));
    state.project = state.history.pop();
    if (!getActiveScreen()) {
      state.activeScreenId = state.project.screens[0]?.id || null;
    }
    state.selectedElementId = null;
    saveToStorage();
    return true;
  }

  function redo() {
    if (state.future.length === 0) return false;
    state.history.push(deepClone(state.project));
    state.project = state.future.pop();
    if (!getActiveScreen()) {
      state.activeScreenId = state.project.screens[0]?.id || null;
    }
    state.selectedElementId = null;
    saveToStorage();
    return true;
  }

  function getActiveScreen() {
    return state.project.screens.find((s) => s.id === state.activeScreenId) || state.project.screens[0];
  }

  function getSelectedElement() {
    const screen = getActiveScreen();
    if (!screen || !state.selectedElementId) return null;
    return screen.elements.find((e) => e.id === state.selectedElementId) || null;
  }

  function getDevice() {
    return DEVICE_PRESETS[state.project.devicePreset] || DEVICE_PRESETS.iphone16pro;
  }

  function addElement(el, recordHistory = true) {
    if (recordHistory) pushHistory();
    const screen = getActiveScreen();
    const newEl = Object.assign({ id: uid("el"), visible: true, locked: false, opacity: 1, stroke: "transparent", strokeWidth: 0, shadow: "none", align: "left", radius: 8 }, el);
    screen.elements.push(newEl);
    state.selectedElementId = newEl.id;
    saveToStorage();
    return newEl;
  }

  function updateElement(id, patch, recordHistory = false) {
    const screen = getActiveScreen();
    const el = screen.elements.find((e) => e.id === id);
    if (!el) return null;
    if (recordHistory) pushHistory();
    Object.assign(el, patch);
    saveToStorage();
    return el;
  }

  function deleteElement(id) {
    const screen = getActiveScreen();
    const idx = screen.elements.findIndex((e) => e.id === id);
    if (idx === -1) return false;
    pushHistory();
    screen.elements.splice(idx, 1);
    if (state.selectedElementId === id) state.selectedElementId = null;
    saveToStorage();
    return true;
  }

  function duplicateElement(id) {
    const screen = getActiveScreen();
    const el = screen.elements.find((e) => e.id === id);
    if (!el) return null;
    pushHistory();
    const copy = deepClone(el);
    copy.id = uid("el");
    copy.name = `${el.name} copia`;
    copy.x = Math.min(el.x + 16, getDevice().width - el.width);
    copy.y = Math.min(el.y + 16, getDevice().height - el.height);
    screen.elements.push(copy);
    state.selectedElementId = copy.id;
    saveToStorage();
    return copy;
  }

  function moveElementOrder(id, delta) {
    const screen = getActiveScreen();
    const idx = screen.elements.findIndex((e) => e.id === id);
    if (idx === -1) return;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= screen.elements.length) return;
    pushHistory();
    const [item] = screen.elements.splice(idx, 1);
    screen.elements.splice(targetIdx, 0, item);
    saveToStorage();
  }

  function addScreen(name, backgroundColor = "#F8FAFC", elements = []) {
    pushHistory();
    const screen = {
      id: uid("scr"),
      name: name || `Pantalla ${state.project.screens.length + 1}`,
      backgroundColor,
      elements: deepClone(elements)
    };
    state.project.screens.push(screen);
    state.activeScreenId = screen.id;
    state.selectedElementId = null;
    saveToStorage();
    return screen;
  }

  function deleteScreen(id) {
    if (state.project.screens.length <= 1) return false;
    pushHistory();
    state.project.screens = state.project.screens.filter((s) => s.id !== id);
    if (state.activeScreenId === id) {
      state.activeScreenId = state.project.screens[0].id;
    }
    state.selectedElementId = null;
    saveToStorage();
    return true;
  }

  loadInitial();

  return {
    DEVICE_PRESETS,
    uid,
    deepClone,
    get state() { return state; },
    get project() { return state.project; },
    getActiveScreen,
    getSelectedElement,
    getDevice,
    pushHistory,
    undo,
    redo,
    addElement,
    updateElement,
    deleteElement,
    duplicateElement,
    moveElementOrder,
    addScreen,
    deleteScreen,
    saveToStorage,
    replaceProject(newProject) {
      pushHistory();
      state.project = deepClone(newProject);
      state.activeScreenId = state.project.screens[0]?.id || null;
      state.selectedElementId = null;
      saveToStorage();
    }
  };
})();
