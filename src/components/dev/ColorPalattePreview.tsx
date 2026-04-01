import React, { useState } from "react";

const ColorPalattePreview = () => {
  const [isDark, setIsDark] = useState(true);

  const darkColors = {
    primary: {
      name: "Primary",
      color: "#C084FC",
      desc: "Vibrant Violet",
      usage: "Primary actions, branding",
    },
    secondary: {
      name: "Secondary",
      color: "#DDD6FE",
      desc: "Lavender Cream",
      usage: "Secondary elements, hover states",
    },
    accent: {
      name: "Accent",
      color: "#FCD34D",
      desc: "Warm Honey Gold",
      usage: "Highlights, badges, important info",
    },
    accent2: {
      name: "Accent 2",
      color: "#FBBF24",
      desc: "Rich Amber",
      usage: "Call-to-action, emphasis",
    },
    background: {
      name: "Background",
      color: "#0A0E1A",
      desc: "Deep Midnight",
      usage: "Main background",
    },
    surface: {
      name: "Surface",
      color: "#1C2333",
      desc: "Rich Charcoal",
      usage: "Cards, panels, elevated surfaces",
    },
    surface2: {
      name: "Surface Light",
      color: "#2D3548",
      desc: "Soft Slate",
      usage: "Hover states, secondary surfaces",
    },
    muted: {
      name: "Muted",
      color: "#94A3B8",
      desc: "Silver Mist",
      usage: "Secondary text, borders",
    },
    cream: {
      name: "Cream",
      color: "#FEF3C7",
      desc: "Soft Cream",
      usage: "Highlights, soft backgrounds",
    },
    success: {
      name: "Success",
      color: "#6EE7B7",
      desc: "Mint Emerald",
      usage: "Success states, confirmations",
    },
    warning: {
      name: "Warning",
      color: "#FCD34D",
      desc: "Warm Honey",
      usage: "Warnings, caution states",
    },
    destructive: {
      name: "Destructive",
      color: "#FB7185",
      desc: "Soft Rose Red",
      usage: "Errors, delete actions",
    },
    text: {
      name: "Text Primary",
      color: "#F8FAFC",
      desc: "Soft White",
      usage: "Primary text",
    },
    textSecondary: {
      name: "Text Secondary",
      color: "#CBD5E1",
      desc: "Pearl Gray",
      usage: "Secondary text, descriptions",
    },
  };

  const lightColors = {
    primary: {
      name: "Primary",
      color: "#9333EA",
      desc: "Rich Violet",
      usage: "Primary actions, branding",
    },
    secondary: {
      name: "Secondary",
      color: "#E9D5FF",
      desc: "Soft Lavender",
      usage: "Secondary elements, hover states",
    },
    accent: {
      name: "Accent",
      color: "#F59E0B",
      desc: "Golden Amber",
      usage: "Highlights, badges, important info",
    },
    accent2: {
      name: "Accent 2",
      color: "#D97706",
      desc: "Deep Amber",
      usage: "Call-to-action, emphasis",
    },
    background: {
      name: "Background",
      color: "#FAF8FF",
      desc: "Creamy White",
      usage: "Main background",
    },
    surface: {
      name: "Surface",
      color: "#FFFFFF",
      desc: "Pure White",
      usage: "Cards, panels, elevated surfaces",
    },
    surface2: {
      name: "Surface Light",
      color: "#F5F3FF",
      desc: "Lavender Mist",
      usage: "Hover states, secondary surfaces",
    },
    muted: {
      name: "Muted",
      color: "#64748B",
      desc: "Cool Gray",
      usage: "Secondary text, borders",
    },
    cream: {
      name: "Cream",
      color: "#FFFBEB",
      desc: "Warm Cream",
      usage: "Highlights, soft backgrounds",
    },
    success: {
      name: "Success",
      color: "#059669",
      desc: "Forest Green",
      usage: "Success states, confirmations",
    },
    warning: {
      name: "Warning",
      color: "#D97706",
      desc: "Warm Amber",
      usage: "Warnings, caution states",
    },
    destructive: {
      name: "Destructive",
      color: "#DC2626",
      desc: "Vivid Red",
      usage: "Errors, delete actions",
    },
    text: {
      name: "Text Primary",
      color: "#0F172A",
      desc: "Rich Black",
      usage: "Primary text",
    },
    textSecondary: {
      name: "Text Secondary",
      color: "#475569",
      desc: "Slate Gray",
      usage: "Secondary text, descriptions",
    },
  };

  const colors = isDark ? darkColors : lightColors;

  return (
    <div
      className="min-h-screen p-8 transition-colors duration-500"
      style={{ backgroundColor: colors.background.color }}
    >
      {/* Fixed Theme Toggle Button */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="fixed top-8 right-8 z-50 flex items-center gap-2 rounded-xl px-6 py-3 font-semibold whitespace-nowrap transition-all duration-200 hover:scale-105 hover:shadow-lg"
        style={{
          backgroundColor: colors.primary.color,
          color: isDark ? "#0A0E1A" : "#FFFFFF",
          boxShadow: `0 4px 14px ${colors.primary.color}40`,
        }}
      >
        <span className="text-xl">{isDark ? "☀️" : "🌙"}</span>
        <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
      </button>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <h1
            className="mb-3 text-4xl font-bold md:text-5xl"
            style={{ color: colors.primary.color }}
          >
            Premium Rich Color Palette
          </h1>
          <p
            className="text-lg md:text-xl"
            style={{ color: colors.textSecondary.color }}
          >
            Luxurious, creamy colors for{" "}
            <span className="font-semibold">{isDark ? "Dark" : "Light"}</span>{" "}
            mode interfaces
          </p>
        </div>

        {/* Color Grid */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(colors).map(([key, value]) => (
            <div
              key={key}
              className="transform overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: colors.surface.color,
                boxShadow: isDark
                  ? "0 10px 40px rgba(0,0,0,0.5)"
                  : "0 10px 40px rgba(0,0,0,0.1)",
              }}
            >
              <div
                className="relative h-40"
                style={{ backgroundColor: value.color }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3
                  className="mb-1 text-xl font-bold"
                  style={{ color: colors.text.color }}
                >
                  {value.name}
                </h3>
                <p
                  className="mb-2 font-mono text-sm"
                  style={{ color: colors.primary.color }}
                >
                  {value.color}
                </p>
                <p
                  className="mb-3 text-sm"
                  style={{ color: colors.textSecondary.color }}
                >
                  {value.desc}
                </p>
                <p className="text-xs" style={{ color: colors.muted.color }}>
                  {value.usage}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Example UI Showcase */}
        <div
          className="mb-8 rounded-3xl p-8 shadow-2xl"
          style={{
            backgroundColor: colors.surface.color,
            boxShadow: isDark
              ? "0 20px 60px rgba(0,0,0,0.5)"
              : "0 20px 60px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            className="mb-6 text-3xl font-bold"
            style={{ color: colors.text.color }}
          >
            Example UI Components
          </h2>

          <div className="space-y-6">
            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                className="rounded-xl px-6 py-3 font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: colors.primary.color,
                  color: isDark ? colors.background.color : "#FFFFFF",
                  boxShadow: `0 4px 14px ${colors.primary.color}40`,
                }}
              >
                Primary Button
              </button>
              <button
                className="rounded-xl px-6 py-3 font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: colors.accent.color,
                  color: isDark ? colors.background.color : "#FFFFFF",
                  boxShadow: `0 4px 14px ${colors.accent.color}40`,
                }}
              >
                Accent Button
              </button>
              <button
                className="rounded-xl px-6 py-3 font-semibold transition-all duration-200 hover:shadow-lg"
                style={{
                  backgroundColor: "transparent",
                  color: colors.primary.color,
                  border: `2px solid ${colors.primary.color}`,
                }}
              >
                Outline Button
              </button>
            </div>

            {/* Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div
                className="rounded-2xl border p-6 transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: colors.surface2.color,
                  borderColor: colors.primary.color + "40",
                }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-2xl"
                  style={{ backgroundColor: colors.primary.color + "20" }}
                >
                  <span style={{ color: colors.primary.color }}>✨</span>
                </div>
                <h3
                  className="mb-2 text-lg font-bold"
                  style={{ color: colors.text.color }}
                >
                  Premium Feature
                </h3>
                <p
                  className="text-sm"
                  style={{ color: colors.textSecondary.color }}
                >
                  Experience luxury with our soft, creamy color palette
                </p>
              </div>

              <div
                className="rounded-2xl border p-6 transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: colors.surface2.color,
                  borderColor: colors.accent.color + "40",
                }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-2xl"
                  style={{ backgroundColor: colors.accent.color + "20" }}
                >
                  <span style={{ color: colors.accent.color }}>🎯</span>
                </div>
                <h3
                  className="mb-2 text-lg font-bold"
                  style={{ color: colors.text.color }}
                >
                  Rich Design
                </h3>
                <p
                  className="text-sm"
                  style={{ color: colors.textSecondary.color }}
                >
                  Warm honey gold accents create engaging interfaces
                </p>
              </div>

              <div
                className="rounded-2xl border p-6 transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: colors.surface2.color,
                  borderColor: colors.success.color + "40",
                }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-2xl"
                  style={{ backgroundColor: colors.success.color + "20" }}
                >
                  <span style={{ color: colors.success.color }}>💎</span>
                </div>
                <h3
                  className="mb-2 text-lg font-bold"
                  style={{ color: colors.text.color }}
                >
                  Soft & Creamy
                </h3>
                <p
                  className="text-sm"
                  style={{ color: colors.textSecondary.color }}
                >
                  {isDark ? "Mint emerald" : "Forest green"} success states feel
                  fresh and premium
                </p>
              </div>
            </div>

            {/* Alert Examples */}
            <div className="mt-8 space-y-3">
              <div
                className="rounded-xl border-l-4 p-4"
                style={{
                  backgroundColor:
                    colors.success.color + (isDark ? "15" : "20"),
                  borderLeftColor: colors.success.color,
                }}
              >
                <p style={{ color: colors.text.color }}>
                  <strong>Success:</strong>{" "}
                  <span style={{ color: colors.textSecondary.color }}>
                    Your changes have been saved successfully
                  </span>
                </p>
              </div>
              <div
                className="rounded-xl border-l-4 p-4"
                style={{
                  backgroundColor:
                    colors.warning.color + (isDark ? "15" : "20"),
                  borderLeftColor: colors.warning.color,
                }}
              >
                <p style={{ color: colors.text.color }}>
                  <strong>Warning:</strong>{" "}
                  <span style={{ color: colors.textSecondary.color }}>
                    Please review your settings before continuing
                  </span>
                </p>
              </div>
              <div
                className="rounded-xl border-l-4 p-4"
                style={{
                  backgroundColor:
                    colors.destructive.color + (isDark ? "15" : "20"),
                  borderLeftColor: colors.destructive.color,
                }}
              >
                <p style={{ color: colors.text.color }}>
                  <strong>Error:</strong>{" "}
                  <span style={{ color: colors.textSecondary.color }}>
                    Unable to complete action. Please try again
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CSS Variables Export */}
        <div
          className="rounded-3xl p-8 shadow-2xl"
          style={{
            backgroundColor: colors.surface.color,
            boxShadow: isDark
              ? "0 20px 60px rgba(0,0,0,0.5)"
              : "0 20px 60px rgba(0,0,0,0.1)",
          }}
        >
          <h3
            className="mb-4 text-2xl font-bold"
            style={{ color: colors.text.color }}
          >
            CSS Variables - Copy & Use
          </h3>
          <pre
            className="overflow-x-auto rounded-xl p-6 text-sm"
            style={{
              backgroundColor: isDark
                ? colors.background.color
                : colors.surface2.color,
              color: isDark ? colors.cream.color : colors.text.color,
            }}
          >
            {`/* Dark Mode */
:root[data-theme="dark"] {
  --primary: #C084FC;
  --secondary: #DDD6FE;
  --accent: #FCD34D;
  --accent-2: #FBBF24;
  --background: #0A0E1A;
  --surface: #1C2333;
  --surface-2: #2D3548;
  --muted: #94A3B8;
  --cream: #FEF3C7;
  --success: #6EE7B7;
  --warning: #FCD34D;
  --destructive: #FB7185;
  --text: #F8FAFC;
  --text-secondary: #CBD5E1;
}

/* Light Mode */
:root[data-theme="light"] {
  --primary: #9333EA;
  --secondary: #E9D5FF;
  --accent: #F59E0B;
  --accent-2: #D97706;
  --background: #FAF8FF;
  --surface: #FFFFFF;
  --surface-2: #F5F3FF;
  --muted: #64748B;
  --cream: #FFFBEB;
  --success: #059669;
  --warning: #D97706;
  --destructive: #DC2626;
  --text: #0F172A;
  --text-secondary: #475569;
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ColorPalattePreview;
