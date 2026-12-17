/* NovaUI Studio — Multi-Format Readable Code & Project Exporters */

window.NovaExporters = (function () {
  function hexToFlutterColor(hex) {
    if (!hex || hex === "transparent") return "Colors.transparent";
    const clean = hex.replace("#", "");
    if (clean.length === 6) return `Color(0xFF${clean.toUpperCase()})`;
    return "Colors.transparent";
  }

  function safeClassName(name) {
    const cleaned = String(name || "Screen")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
    return (cleaned || "Screen") + "Screen";
  }

  function escapeStr(s) {
    return String(s ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
  }

  function slug(s) {
    return String(s || "novaui-export")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "novaui-export";
  }

  function exportNovaUIJSON(scope) {
    const payload = scope === "current"
      ? {
          schema: "novaui.project/1.0",
          name: NovaState.project.name,
          updatedAt: new Date().toISOString(),
          devicePreset: NovaState.project.devicePreset,
          tokens: NovaState.project.tokens,
          screens: [NovaState.getActiveScreen()]
        }
      : Object.assign({}, NovaState.project, { updatedAt: new Date().toISOString() });

    return {
      filename: `${slug(NovaState.project.name)}.novaui.json`,
      mime: "application/json",
      content: JSON.stringify(payload, null, 2)
    };
  }

  function exportDesignTokens() {
    const t = NovaState.project.tokens;
    const out = {
      $schema: "https://tr.designtokens.org/format/",
      color: Object.fromEntries(
        Object.entries(t.colors).map(([k, v]) => [k, { $value: v, $type: "color" }])
      ),
      typography: {
        fontFamily: { $value: t.typography.fontFamily, $type: "fontFamily" },
        baseSize: { $value: `${t.typography.baseSize}px`, $type: "dimension" },
        headingWeight: { $value: Number(t.typography.headingWeight), $type: "fontWeight" }
      },
      spacing: {
        base: { $value: `${t.spacing.base}px`, $type: "dimension" },
        radius: { $value: `${t.spacing.radius}px`, $type: "dimension" }
      }
    };
    return {
      filename: `${slug(NovaState.project.name)}.tokens.json`,
      mime: "application/json",
      content: JSON.stringify(out, null, 2)
    };
  }

  function exportFlutter(screen) {
    const cls = safeClassName(screen.name);
    const widgets = screen.elements
      .filter((e) => e.visible !== false)
      .map((el) => {
        const radius = el.radius || 0;
        const fill = hexToFlutterColor(el.fill);
        const color = hexToFlutterColor(el.color);
        const border = el.strokeWidth > 0 && el.stroke && el.stroke !== "transparent"
          ? `border: Border.all(color: ${hexToFlutterColor(el.stroke)}, width: ${el.strokeWidth}),`
          : "";

        let child;
        if (el.type === "button") {
          child = `ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: ${fill},
              foregroundColor: ${color},
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(${radius})),
            ),
            onPressed: () { /* TODO: Navegar a ${el.action?.targetScreenId || "pantalla"} */ },
            child: const Text("${escapeStr(el.text)}", style: TextStyle(fontSize: ${el.fontSize || 14}, fontWeight: FontWeight.w${el.fontWeight || 600})),
          )`;
        } else if (el.type === "input") {
          child = `TextField(
            decoration: InputDecoration(
              hintText: "${escapeStr(el.text)}",
              filled: true,
              fillColor: ${fill},
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(${radius})),
            ),
          )`;
        } else {
          child = `Container(
            decoration: BoxDecoration(
              color: ${fill},
              borderRadius: BorderRadius.circular(${radius}),
              ${border}
            ),
            alignment: Alignment.${el.align === "center" ? "center" : el.align === "right" ? "centerRight" : "centerLeft"},
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: const Text(
              "${escapeStr(el.text || el.name)}",
              style: TextStyle(color: ${color}, fontSize: ${el.fontSize || 14}, fontWeight: FontWeight.w${el.fontWeight || 500}),
            ),
          )`;
        }

        return `          Positioned(
            left: ${Math.round(el.x)},
            top: ${Math.round(el.y)},
            width: ${Math.round(el.width)},
            height: ${Math.round(el.height)},
            child: ${child},
          ),`;
      })
      .join("\n");

    const code = `// Generado por NovaUI Studio — Pantalla: ${screen.name}
import 'package:flutter/material.dart';

class ${cls} extends StatelessWidget {
  const ${cls}({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: ${hexToFlutterColor(screen.backgroundColor || "#FFFFFF")},
      body: SafeArea(
        child: Stack(
          children: [
${widgets}
          ],
        ),
      ),
    );
  }
}
`;
    return { filename: `${slug(screen.name)}.dart`, mime: "text/plain", content: code };
  }

  function exportReactNative(screen) {
    const cls = safeClassName(screen.name);
    const items = screen.elements.filter((e) => e.visible !== false);

    const jsx = items.map((el, i) => {
      const styleRef = `styles.el_${i}`;
      if (el.type === "button") {
        return `      <TouchableOpacity style={${styleRef}} activeOpacity={0.85} onPress={() => {}}>
        <Text style={{ color: '${el.color || "#FFFFFF"}', fontSize: ${el.fontSize || 14}, fontWeight: '${el.fontWeight || "600"}' }}>${el.text || "Botón"}</Text>
      </TouchableOpacity>`;
      }
      if (el.type === "input") {
        return `      <TextInput style={${styleRef}} placeholder="${escapeStr(el.text)}" placeholderTextColor="${el.color || "#64748B"}" />`;
      }
      return `      <View style={${styleRef}}>
        <Text style={{ color: '${el.color || "#0F172A"}', fontSize: ${el.fontSize || 14}, fontWeight: '${el.fontWeight || "500"}' }}>${el.text || ""}</Text>
      </View>`;
    }).join("\n");

    const styleEntries = items.map((el, i) => `  el_${i}: {
    position: 'absolute',
    left: ${Math.round(el.x)},
    top: ${Math.round(el.y)},
    width: ${Math.round(el.width)},
    height: ${Math.round(el.height)},
    backgroundColor: '${el.fill || "transparent"}',
    borderRadius: ${el.radius || 0},
    borderWidth: ${el.strokeWidth || 0},
    borderColor: '${el.stroke || "transparent"}',
    justifyContent: 'center',
    alignItems: '${el.align === "center" ? "center" : el.align === "right" ? "flex-end" : "flex-start"}',
    paddingHorizontal: 12,
  },`).join("\n");

    const code = `// Generado por NovaUI Studio — Pantalla: ${screen.name}
import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';

export default function ${cls}() {
  return (
    <SafeAreaView style={styles.screen}>
${jsx}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '${screen.backgroundColor || "#FFFFFF"}',
  },
${styleEntries}
});
`;
    return { filename: `${cls}.jsx`, mime: "text/plain", content: code };
  }

  function exportSwiftUI(screen) {
    const cls = safeClassName(screen.name);
    const items = screen.elements.filter((e) => e.visible !== false);

    const body = items.map((el) => {
      const cx = Math.round(el.x + el.width / 2);
      const cy = Math.round(el.y + el.height / 2);
      if (el.type === "button") {
        return `            Button(action: {}) {
                Text("${escapeStr(el.text)}")
                    .font(.system(size: ${el.fontSize || 14}, weight: .semibold))
                    .foregroundColor(Color(hex: "${el.color || "#FFFFFF"}"))
                    .frame(width: ${Math.round(el.width)}, height: ${Math.round(el.height)})
                    .background(Color(hex: "${el.fill || "#4F46E5"}"))
                    .cornerRadius(${el.radius || 0})
            }
            .position(x: ${cx}, y: ${cy})`;
      }
      return `            RoundedRectangle(cornerRadius: ${el.radius || 0})
                .fill(Color(hex: "${el.fill || "#FFFFFF"}"))
                .frame(width: ${Math.round(el.width)}, height: ${Math.round(el.height)})
                .overlay(
                    Text("${escapeStr(el.text || "")}")
                        .font(.system(size: ${el.fontSize || 14}))
                        .foregroundColor(Color(hex: "${el.color || "#0F172A"}"))
                )
                .position(x: ${cx}, y: ${cy})`;
    }).join("\n\n");

    const code = `// Generado por NovaUI Studio — Pantalla: ${screen.name}
import SwiftUI

struct ${cls}: View {
    var body: some View {
        ZStack {
            Color(hex: "${screen.backgroundColor || "#FFFFFF"}")
                .ignoresSafeArea()

${body}
        }
    }
}
`;
    return { filename: `${cls}.swift`, mime: "text/plain", content: code };
  }

  function exportCompose(screen) {
    const cls = safeClassName(screen.name);
    const items = screen.elements.filter((e) => e.visible !== false);

    const body = items.map((el) => {
      const fillHex = (el.fill && el.fill !== "transparent") ? `0xFF${el.fill.replace("#", "").toUpperCase()}` : "0x00000000";
      const textHex = `0xFF${(el.color || "#0F172A").replace("#", "").toUpperCase()}`;
      if (el.type === "button") {
        return `        Button(
            onClick = { /* TODO: Navegar */ },
            modifier = Modifier.offset(x = ${Math.round(el.x)}.dp, y = ${Math.round(el.y)}.dp).size(width = ${Math.round(el.width)}.dp, height = ${Math.round(el.height)}.dp),
            shape = RoundedCornerShape(${el.radius || 0}.dp),
            colors = ButtonDefaults.buttonColors(containerColor = Color(${fillHex}))
        ) {
            Text(text = "${escapeStr(el.text)}", color = Color(${textHex}), fontSize = ${el.fontSize || 14}.sp)
        }`;
      }
      return `        Surface(
            modifier = Modifier.offset(x = ${Math.round(el.x)}.dp, y = ${Math.round(el.y)}.dp).size(width = ${Math.round(el.width)}.dp, height = ${Math.round(el.height)}.dp),
            shape = RoundedCornerShape(${el.radius || 0}.dp),
            color = Color(${fillHex})
        ) {
            Text(text = "${escapeStr(el.text || "")}", color = Color(${textHex}), fontSize = ${el.fontSize || 14}.sp, modifier = Modifier.padding(10.dp))
        }`;
    }).join("\n\n");

    const code = `// Generado por NovaUI Studio — Pantalla: ${screen.name}
package com.example.novaui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun ${cls}() {
    Box(modifier = Modifier.fillMaxSize()) {
${body}
    }
}
`;
    return { filename: `${cls}.kt`, mime: "text/plain", content: code };
  }

  function exportHTML(screen) {
    const dev = NovaState.getDevice();
    const els = screen.elements.filter((e) => e.visible !== false).map((el) => {
      const tag = el.type === "button" ? "button" : "div";
      const border = el.strokeWidth > 0 && el.stroke && el.stroke !== "transparent"
        ? `border:${el.strokeWidth}px solid ${el.stroke};`
        : "border:none;";
      return `    <${tag} data-novaui-type="${el.type}" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.width}px;height:${el.height}px;background:${el.fill || "transparent"};color:${el.color || "#0F172A"};border-radius:${el.radius || 0}px;${border}font-size:${el.fontSize || 14}px;font-weight:${el.fontWeight || 500};display:flex;align-items:center;justify-content:${el.align === "center" ? "center" : el.align === "right" ? "flex-end" : "flex-start"};padding:0 12px;box-sizing:border-box;">${NovaRenderer.escapeHtml(el.text || "")}</${tag}>`;
    }).join("\n");

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${NovaRenderer.escapeHtml(screen.name)} — NovaUI Export</title>
</head>
<body style="margin:0;background:#0f172a;display:flex;justify-content:center;align-items:center;min-height:100vh;font-family:Inter,system-ui,sans-serif;">
  <main data-novaui-screen="${NovaRenderer.escapeHtml(screen.name)}" style="position:relative;width:${dev.width}px;height:${dev.height}px;background:${screen.backgroundColor || "#FFFFFF"};border-radius:32px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.45);">
${els}
  </main>
</body>
</html>
`;
    return { filename: `${slug(screen.name)}.html`, mime: "text/html", content: html };
  }

  function exportSVG(screen) {
    const dev = NovaState.getDevice();
    const shapes = screen.elements.filter((e) => e.visible !== false).map((el) => {
      const fill = el.fill && el.fill !== "transparent" ? el.fill : "none";
      const stroke = el.strokeWidth > 0 && el.stroke && el.stroke !== "transparent" ? el.stroke : "none";
      const textX = el.align === "center" ? el.x + el.width / 2 : el.x + 12;
      const anchor = el.align === "center" ? "middle" : "start";
      return `  <g data-name="${NovaRenderer.escapeHtml(el.name)}" data-type="${el.type}">
    <rect x="${el.x}" y="${el.y}" width="${el.width}" height="${el.height}" rx="${Math.min(el.radius || 0, Math.min(el.width, el.height) / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="${el.strokeWidth || 0}" opacity="${el.opacity ?? 1}" />
    ${el.text ? `<text x="${textX}" y="${el.y + el.height / 2 + 5}" fill="${el.color || "#0F172A"}" font-family="Inter, sans-serif" font-size="${el.fontSize || 14}" font-weight="${el.fontWeight || 500}" text-anchor="${anchor}">${NovaRenderer.escapeHtml(el.text)}</text>` : ""}
  </g>`;
    }).join("\n");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${dev.width}" height="${dev.height}" viewBox="0 0 ${dev.width} ${dev.height}">
  <rect width="100%" height="100%" fill="${screen.backgroundColor || "#FFFFFF"}" />
${shapes}
</svg>
`;
    return { filename: `${slug(screen.name)}.svg`, mime: "image/svg+xml", content: svg };
  }

  function generate(format, scope = "current") {
    const screen = NovaState.getActiveScreen();
    switch (format) {
      case "novaui-json": return exportNovaUIJSON(scope);
      case "design-tokens": return exportDesignTokens();
      case "flutter": return exportFlutter(screen);
      case "react-native": return exportReactNative(screen);
      case "swiftui": return exportSwiftUI(screen);
      case "compose": return exportCompose(screen);
      case "html": return exportHTML(screen);
      case "svg": return exportSVG(screen);
      default: return exportNovaUIJSON(scope);
    }
  }

  return { generate };
})();
