/* NovaUI Studio — Component Catalog & Screen Templates */

window.NovaComponents = (function () {
  const CATALOG = [
    {
      category: "Estructura",
      items: [
        {
          type: "appbar", label: "AppBar", icon: "▭",
          defaults: { name: "Barra Superior", width: 393, height: 56, x: 0, y: 40, text: "Título", fill: "#FFFFFF", color: "#0F172A", fontSize: 17, fontWeight: "700", radius: 0, stroke: "#E2E8F0", strokeWidth: 1, align: "left" }
        },
        {
          type: "bottom_nav", label: "Nav Inferior", icon: "▤",
          defaults: { name: "Navegación Inferior", width: 393, height: 72, x: 0, y: 744, text: "Inicio|Buscar|Perfil", fill: "#FFFFFF", color: "#64748B", accentColor: "#4F46E5", fontSize: 11, fontWeight: "600", radius: 0, stroke: "#E2E8F0", strokeWidth: 1, align: "center" }
        },
        {
          type: "card", label: "Tarjeta", icon: "▢",
          defaults: { name: "Tarjeta", width: 340, height: 120, x: 26, y: 140, text: "Título de tarjeta", subtext: "Descripción corta", fill: "#FFFFFF", color: "#0F172A", fontSize: 16, fontWeight: "700", radius: 18, stroke: "#E2E8F0", strokeWidth: 1, shadow: "sm", align: "left" }
        },
        {
          type: "container", label: "Contenedor", icon: "⬜",
          defaults: { name: "Contenedor", width: 160, height: 100, x: 40, y: 200, text: "", fill: "#EEF2FF", color: "#312E81", fontSize: 12, fontWeight: "500", radius: 14, stroke: "#C7D2FE", strokeWidth: 1, align: "center" }
        }
      ]
    },
    {
      category: "Controles",
      items: [
        {
          type: "button", label: "Botón", icon: "◉",
          defaults: { name: "Botón Primario", width: 220, height: 48, x: 86, y: 240, text: "Continuar", fill: "#4F46E5", color: "#FFFFFF", fontSize: 14, fontWeight: "600", radius: 14, stroke: "transparent", strokeWidth: 0, shadow: "sm", align: "center" }
        },
        {
          type: "input", label: "Campo Texto", icon: "⌨",
          defaults: { name: "Campo de Texto", width: 340, height: 48, x: 26, y: 220, text: "Escribe aquí...", fill: "#FFFFFF", color: "#64748B", fontSize: 14, fontWeight: "400", radius: 12, stroke: "#CBD5E1", strokeWidth: 1, align: "left" }
        },
        {
          type: "toggle", label: "Interruptor", icon: "⇌",
          defaults: { name: "Interruptor", width: 340, height: 44, x: 26, y: 290, text: "Notificaciones", checked: true, fill: "#FFFFFF", color: "#0F172A", accentColor: "#10B981", fontSize: 13, fontWeight: "500", radius: 12, stroke: "#E2E8F0", strokeWidth: 1, align: "left" }
        },
        {
          type: "fab", label: "FAB (+)", icon: "⊕",
          defaults: { name: "Botón Flotante", width: 58, height: 58, x: 310, y: 660, text: "+", fill: "#4F46E5", color: "#FFFFFF", fontSize: 28, fontWeight: "600", radius: 999, stroke: "transparent", strokeWidth: 0, shadow: "lg", align: "center" }
        }
      ]
    },
    {
      category: "Contenido",
      items: [
        {
          type: "heading", label: "Encabezado", icon: "H",
          defaults: { name: "Encabezado", width: 280, height: 34, x: 24, y: 120, text: "Encabezado principal", fill: "transparent", color: "#0F172A", fontSize: 22, fontWeight: "700", radius: 0, stroke: "transparent", strokeWidth: 0, align: "left" }
        },
        {
          type: "text", label: "Párrafo", icon: "¶",
          defaults: { name: "Texto", width: 320, height: 44, x: 24, y: 164, text: "Texto descriptivo para tu aplicación móvil.", fill: "transparent", color: "#475569", fontSize: 14, fontWeight: "400", radius: 0, stroke: "transparent", strokeWidth: 0, align: "left" }
        },
        {
          type: "badge", label: "Insignia", icon: "◈",
          defaults: { name: "Insignia", width: 108, height: 28, x: 24, y: 130, text: "NUEVO", fill: "#EEF2FF", color: "#4F46E5", fontSize: 11, fontWeight: "700", radius: 999, stroke: "transparent", strokeWidth: 0, align: "center" }
        },
        {
          type: "avatar", label: "Avatar", icon: "☺",
          defaults: { name: "Avatar", width: 64, height: 64, x: 160, y: 120, text: "NU", fill: "#0EA5E9", color: "#FFFFFF", fontSize: 20, fontWeight: "700", radius: 999, stroke: "#FFFFFF", strokeWidth: 2, shadow: "sm", align: "center" }
        },
        {
          type: "list_tile", label: "Item Lista", icon: "☰",
          defaults: { name: "Item de Lista", width: 350, height: 64, x: 22, y: 310, text: "Elemento de lista", subtext: "Subtítulo informativo", icon: "⭐", fill: "#FFFFFF", color: "#0F172A", fontSize: 14, fontWeight: "600", radius: 14, stroke: "#E2E8F0", strokeWidth: 1, shadow: "sm", align: "left" }
        },
        {
          type: "image", label: "Imagen", icon: "🖼",
          defaults: { name: "Imagen", width: 350, height: 170, x: 22, y: 140, text: "Imagen / Banner", fill: "#E2E8F0", color: "#64748B", fontSize: 13, fontWeight: "600", radius: 16, stroke: "#CBD5E1", strokeWidth: 1, align: "center" }
        },
        {
          type: "progress", label: "Progreso", icon: "▬",
          defaults: { name: "Barra de Progreso", width: 320, height: 28, x: 24, y: 390, text: "68%", value: 68, fill: "#E2E8F0", color: "#0F172A", accentColor: "#10B981", fontSize: 11, fontWeight: "700", radius: 999, stroke: "transparent", strokeWidth: 0, align: "left" }
        },
        {
          type: "chart", label: "Gráfico", icon: "📊",
          defaults: { name: "Gráfico de Barras", width: 350, height: 150, x: 22, y: 430, text: "Métrica semanal", fill: "#FFFFFF", color: "#0F172A", accentColor: "#4F46E5", fontSize: 13, fontWeight: "700", radius: 16, stroke: "#E2E8F0", strokeWidth: 1, shadow: "sm", align: "left" }
        }
      ]
    }
  ];

  const TEMPLATES = [
    {
      id: "tpl_login",
      name: "Login Moderno",
      desc: "Email, contraseña y botón CTA",
      backgroundColor: "#FFFFFF",
      elements: [
        { type: "avatar", name: "Logo", x: 161, y: 110, width: 70, height: 70, text: "◈", fill: "#4F46E5", color: "#FFFFFF", fontSize: 30, fontWeight: "700", radius: 22, align: "center" },
        { type: "heading", name: "Bienvenida", x: 30, y: 205, width: 333, height: 38, text: "Bienvenido de vuelta", fill: "transparent", color: "#0F172A", fontSize: 24, fontWeight: "700", align: "center" },
        { type: "text", name: "Subtítulo", x: 40, y: 246, width: 313, height: 36, text: "Inicia sesión para acceder a tu cuenta", fill: "transparent", color: "#64748B", fontSize: 14, fontWeight: "400", align: "center" },
        { type: "input", name: "Email", x: 26, y: 316, width: 341, height: 50, text: "correo@ejemplo.com", fill: "#F8FAFC", color: "#64748B", fontSize: 14, radius: 12, stroke: "#CBD5E1", strokeWidth: 1, align: "left" },
        { type: "input", name: "Contraseña", x: 26, y: 380, width: 341, height: 50, text: "••••••••", fill: "#F8FAFC", color: "#64748B", fontSize: 14, radius: 12, stroke: "#CBD5E1", strokeWidth: 1, align: "left" },
        { type: "button", name: "Entrar", x: 26, y: 454, width: 341, height: 52, text: "Iniciar sesión", fill: "#4F46E5", color: "#FFFFFF", fontSize: 15, fontWeight: "700", radius: 14, shadow: "md", align: "center" },
        { type: "text", name: "Crear cuenta", x: 40, y: 526, width: 313, height: 28, text: "¿No tienes cuenta? Regístrate", fill: "transparent", color: "#4F46E5", fontSize: 13, fontWeight: "600", align: "center" }
      ]
    },
    {
      id: "tpl_ecommerce",
      name: "Producto E-Commerce",
      desc: "Hero imagen, precio y comprar",
      backgroundColor: "#F8FAFC",
      elements: [
        { type: "appbar", name: "Header Producto", x: 0, y: 40, width: 393, height: 54, text: "← Detalle", fill: "#FFFFFF", color: "#0F172A", fontSize: 16, fontWeight: "700", stroke: "#E2E8F0", strokeWidth: 1, align: "left" },
        { type: "image", name: "Foto Producto", x: 20, y: 112, width: 353, height: 260, text: "Auriculares Pro X", fill: "#E2E8F0", color: "#475569", fontSize: 16, fontWeight: "700", radius: 22, stroke: "#CBD5E1", strokeWidth: 1, align: "center" },
        { type: "badge", name: "Descuento", x: 20, y: 390, width: 96, height: 26, text: "-20% OFF", fill: "#FEE2E2", color: "#B91C1C", fontSize: 11, fontWeight: "700", radius: 999, align: "center" },
        { type: "heading", name: "Nombre", x: 20, y: 428, width: 353, height: 34, text: "Auriculares Studio ANC", fill: "transparent", color: "#0F172A", fontSize: 22, fontWeight: "700", align: "left" },
        { type: "heading", name: "Precio", x: 20, y: 466, width: 200, height: 34, text: "$ 129.99", fill: "transparent", color: "#4F46E5", fontSize: 24, fontWeight: "700", align: "left" },
        { type: "text", name: "Descripción", x: 20, y: 508, width: 353, height: 58, text: "Cancelación activa de ruido, 40 horas de batería y carga rápida USB-C.", fill: "transparent", color: "#475569", fontSize: 13, fontWeight: "400", align: "left" },
        { type: "button", name: "Agregar", x: 20, y: 690, width: 353, height: 54, text: "Agregar al carrito", fill: "#0F172A", color: "#FFFFFF", fontSize: 15, fontWeight: "700", radius: 16, shadow: "md", align: "center" }
      ]
    }
  ];

  function findByType(type) {
    for (const cat of CATALOG) {
      const found = cat.items.find((i) => i.type === type);
      if (found) return found;
    }
    return null;
  }

  return { CATALOG, TEMPLATES, findByType };
})();
