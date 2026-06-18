/* @ds-bundle: {"format":3,"namespace":"BotfolioDesignSystem_1ae4b4","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"PortraitCard","sourcePath":"components/media/PortraitCard.jsx"},{"name":"SatelliteCTA","sourcePath":"components/media/SatelliteCTA.jsx"},{"name":"NavPill","sourcePath":"components/navigation/NavPill.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"da382a3f0f23","components/core/Button.jsx":"32bba8fcb08b","components/core/Eyebrow.jsx":"fb7eefb83afc","components/forms/Select.jsx":"b4d719e012d6","components/forms/TextField.jsx":"1d4f54358ffa","components/media/PortraitCard.jsx":"1c2c5302fe06","components/media/SatelliteCTA.jsx":"621b4fcd8ca6","components/navigation/NavPill.jsx":"c7801d2c51e6","components/navigation/SiteFooter.jsx":"595337e681c3","ui_kits/marketing/App.jsx":"aa8a7b8cf12e","ui_kits/marketing/CTABand.jsx":"7873f0e304c1","ui_kits/marketing/Constellation.jsx":"f15fd243f323","ui_kits/marketing/Hero.jsx":"682bb027cdd1","ui_kits/marketing/Marketplace.jsx":"886b3d33cc32"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BotfolioDesignSystem_1ae4b4 = window.BotfolioDesignSystem_1ae4b4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio Badge / Chip — a white pill category tag.
 * Used for overlaid labels on media ("Story"), agent categories, status tags.
 */
function Badge({
  children,
  tone = "default",
  style = {},
  ...rest
}) {
  const tones = {
    default: {
      background: "var(--color-white)",
      color: "var(--color-ink)",
      border: "none"
    },
    outline: {
      background: "transparent",
      color: "var(--color-ink)",
      border: "1px solid var(--border-hairline)"
    },
    ink: {
      background: "var(--color-ink)",
      color: "var(--color-canvas)",
      border: "none"
    },
    signal: {
      background: "var(--accent)",
      color: "var(--color-white)",
      border: "none"
    },
    verified: {
      background: "var(--color-white)",
      color: "var(--color-clay)",
      border: "1px solid rgba(154,58,10,0.25)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "8px 20px",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      fontWeight: "var(--fw-medium)",
      lineHeight: 1,
      letterSpacing: "-0.2px",
      whiteSpace: "nowrap",
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio Button — the pill CTA.
 * Three variants:
 *  - "primary"  : Ink Black pill, cream text, 20px radius (all marketing CTAs)
 *  - "secondary": White pill, ink text, 1.5px ink outline, 20px radius
 *  - "consent"  : Signal Orange pill, white text, 24px radius (legal/consent ONLY)
 */
function Button({
  variant = "primary",
  size = "md",
  as = "button",
  icon = null,
  iconRight = false,
  disabled = false,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "4px 18px",
      fontSize: 14
    },
    md: {
      padding: "6px 24px",
      fontSize: 16
    },
    lg: {
      padding: "14px 40px",
      fontSize: 16
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    lineHeight: 1.3,
    letterSpacing: "-0.32px",
    borderRadius: "var(--radius-cta)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "transform 120ms ease, background 120ms ease, color 120ms ease",
    textDecoration: "none",
    whiteSpace: "nowrap",
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--cta-fill)",
      color: "var(--cta-text)",
      border: "1.5px solid var(--color-ink)",
      fontWeight: "var(--fw-medium)"
    },
    secondary: {
      background: "var(--color-white)",
      color: "var(--color-ink)",
      border: "1.5px solid var(--color-ink)",
      fontWeight: "var(--fw-body)"
    },
    consent: {
      background: "var(--accent)",
      color: "var(--color-white)",
      border: "1.5px solid var(--accent)",
      borderRadius: "var(--radius-consent)",
      fontWeight: "var(--fw-medium)"
    }
  };
  const Tag = as;
  const arrow = icon === true ? /*#__PURE__*/React.createElement(Arrow, null) : icon;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    disabled: Tag === "button" ? disabled : undefined,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.97)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
    }
  }, rest), arrow && !iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, arrow) : null, children, arrow && iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, arrow) : null);
}
function Arrow() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8h9M8.5 4l4 4-4 4",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio Eyebrow — the section-category signal.
 * A tiny accent dot + uppercase tracked label. The dot is the identity;
 * never omit it.
 */
function Eyebrow({
  children,
  color,
  dotColor = "var(--accent-arc)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-sans)",
      fontSize: "var(--t-eyebrow-size)",
      lineHeight: "var(--t-eyebrow-line)",
      fontWeight: "var(--fw-bold)",
      letterSpacing: "var(--t-eyebrow-track)",
      textTransform: "uppercase",
      color: color || "var(--text-primary)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: dotColor,
      flex: "none"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio Select — pill dropdown trigger.
 * A full-pill control with a trailing chevron. Two tones: `light` (white on
 * cream) and `onInk` (used in the footer / dark surfaces).
 */
function Select({
  value,
  options = [],
  tone = "light",
  onChange,
  style = {},
  ...rest
}) {
  const tones = {
    light: {
      background: "var(--color-white)",
      color: "var(--color-ink)",
      border: "1px solid var(--border-hairline)",
      chevron: "var(--color-ink)"
    },
    onInk: {
      background: "var(--color-ink)",
      color: "#fff",
      border: "1px solid var(--border-on-ink)",
      chevron: "#fff"
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    value: value,
    onChange: onChange,
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      background: t.background,
      color: t.color,
      border: t.border,
      borderRadius: "var(--radius-pill)",
      padding: "10px 44px 10px 22px",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      fontWeight: "var(--fw-medium)",
      cursor: "pointer",
      outline: "none",
      ...style
    }
  }, rest), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o))), /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: 18,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 4.5L6 7.5l3-3",
    stroke: t.chevron,
    strokeWidth: "1.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio TextField — pill text input.
 * White fill, low-opacity ink hairline border, 999px radius. The nav search
 * field and marketing form inputs share this shape.
 */
function TextField({
  label,
  icon,
  type = "text",
  fullWidth = false,
  style = {},
  inputStyle = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: fullWidth ? "block" : "inline-block",
      width: fullWidth ? "100%" : "auto"
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginBottom: 8,
      fontSize: 14,
      fontWeight: "var(--fw-medium)",
      color: "var(--text-primary)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--color-white)",
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-pill)",
      padding: "12px 24px",
      width: fullWidth ? "100%" : "auto",
      ...style
    }
  }, icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      color: "var(--text-secondary)"
    }
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    style: {
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      fontWeight: "var(--fw-body)",
      color: "var(--text-primary)",
      width: fullWidth ? "100%" : 240,
      ...inputStyle
    }
  }, rest))));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/media/SatelliteCTA.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio SatelliteCTA — the white circular micro-CTA that docks onto the
 * bottom-right perimeter of a circular portrait, protruding ~40% outside.
 * A "moon" attached to the portrait's orbit.
 */
function SatelliteCTA({
  size = 56,
  label = "Open",
  as = "button",
  style = {},
  ...rest
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    "aria-label": label,
    style: {
      width: size,
      height: size,
      borderRadius: "50%",
      background: "var(--color-white)",
      border: "none",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "var(--shadow-1)",
      transition: "transform 140ms ease",
      padding: 0,
      ...style
    },
    onMouseEnter: e => e.currentTarget.style.transform = "scale(1.06)",
    onMouseLeave: e => e.currentTarget.style.transform = "scale(1)"
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: size * 0.36,
    height: size * 0.36,
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8h9M8.5 4l4 4-4 4",
    stroke: "var(--color-ink)",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
}
Object.assign(__ds_scope, { SatelliteCTA });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/SatelliteCTA.jsx", error: String((e && e.message) || e) }); }

// components/media/PortraitCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio PortraitCard — the constellation's atom.
 * A square image cropped to a perfect circle, a white satellite CTA docked
 * bottom-right (~40% outside), an eyebrow label, and an H3 title below.
 * Place these asymmetrically — never on a tidy grid.
 */
function PortraitCard({
  image,
  alt = "",
  eyebrow,
  title,
  size = 300,
  tone = "var(--color-signal-light)",
  align = "left",
  onOpen,
  style = {},
  ...rest
}) {
  // Warm radial placeholder when no image is supplied (subject fades to canvas).
  const placeholder = `radial-gradient(120% 120% at 35% 28%, ${tone} 0%, var(--accent-deep) 38%, var(--color-ink) 105%)`;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: align === "center" ? "center" : "flex-start",
      width: size,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "img",
    "aria-label": alt,
    style: {
      width: size,
      height: size,
      borderRadius: "50%",
      overflow: "hidden",
      background: image ? `center/cover no-repeat url("${image}")` : placeholder,
      boxShadow: "var(--shadow-2)"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.SatelliteCTA, {
    size: Math.round(size * 0.19),
    label: `Open ${title || "agent"}`,
    onClick: onOpen,
    style: {
      position: "absolute",
      right: "4%",
      bottom: "4%",
      transform: "translate(28%, 28%)"
    }
  })), eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow)) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: eyebrow ? "12px 0 0" : "28px 0 0",
      maxWidth: size + 24,
      textAlign: align === "center" ? "center" : "left",
      textWrap: "pretty"
    }
  }, title) : null);
}
Object.assign(__ds_scope, { PortraitCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/PortraitCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio NavPill — the floating, full-pill site navigation.
 * White pill with a barely-there shadow, docked ~24px below the viewport top.
 * Logo left, primary links centered, search circle right.
 */
function NavPill({
  logoSrc,
  brand = "Botfolio",
  links = ["For agents", "For builders", "Marketplace", "Standards", "News"],
  active,
  onSearch,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 32,
      background: "var(--color-white)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-1)",
      padding: "12px 16px 12px 28px",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      textDecoration: "none"
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: brand,
    height: 28,
    style: {
      display: "block"
    }
  }) : /*#__PURE__*/React.createElement(Mark, {
    brand: brand
  })), /*#__PURE__*/React.createElement("ul", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 40,
      listStyle: "none",
      margin: 0,
      padding: 0
    }
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--color-ink)",
      fontSize: "var(--t-label-size)",
      fontWeight: "var(--fw-medium)",
      letterSpacing: "var(--t-label-track)",
      textDecoration: "none",
      opacity: active === l ? 1 : 0.85,
      borderBottom: active === l ? "1.5px solid var(--color-ink)" : "1.5px solid transparent",
      paddingBottom: 2,
      whiteSpace: "nowrap"
    }
  }, l)))), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Search",
    onClick: onSearch,
    style: {
      width: 48,
      height: 48,
      borderRadius: "50%",
      border: "1px solid var(--border-hairline)",
      background: "var(--color-white)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "5.5",
    stroke: "var(--color-ink)",
    strokeWidth: "1.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12.5 12.5L16 16",
    stroke: "var(--color-ink)",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }))));
}
function Mark({
  brand
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "30",
    height: "30",
    viewBox: "0 0 40 40",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "17.25",
    stroke: "var(--accent-arc)",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "8.5",
    fill: "var(--color-ink)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "2.75",
    r: "3.5",
    fill: "var(--accent)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.6px",
      color: "var(--color-ink)"
    }
  }, brand));
}
Object.assign(__ds_scope, { NavPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavPill.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Botfolio SiteFooter — warm ink footer.
 * Big conversational H2, a 4-column link grid, a hairline divider, and a
 * bottom row with copyright, legal links, a pill country selector, and socials.
 */
const DEFAULT_COLUMNS = [{
  header: "Marketplace",
  links: ["Discover agents", "Categories", "Featured", "Submit an agent"]
}, {
  header: "Build",
  links: ["Developer docs", "Identity SDK", "Open standards", "Status"]
}, {
  header: "Company",
  links: ["About", "Trust & safety", "Careers", "Press"]
}, {
  header: "Need help?",
  links: ["Support", "Verification", "Report an agent", "Contact"],
  iconed: true
}];
function SiteFooter({
  headline = "We're here whenever your agents need us.",
  logoSrc,
  columns = DEFAULT_COLUMNS,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--surface-footer)",
      color: "var(--color-white)",
      fontFamily: "var(--font-sans)",
      padding: "100px 48px 148px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--layout-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "var(--color-white)",
      maxWidth: 620,
      marginBottom: 72,
      textWrap: "balance"
    }
  }, headline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 32
    }
  }, columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.header
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: "var(--fw-bold)",
      letterSpacing: "var(--t-eyebrow-track)",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.55)",
      marginBottom: 20
    }
  }, col.header), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, col.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.92)",
      fontSize: "var(--t-footer-size)",
      fontWeight: "var(--fw-body)",
      textDecoration: "none"
    }
  }, col.iconed ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-block",
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "var(--accent-arc)",
      marginRight: 10,
      verticalAlign: "middle"
    }
  }) : null, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "rgba(255,255,255,0.18)",
      margin: "64px 0 28px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 24,
      flexWrap: "wrap",
      color: "rgba(255,255,255,0.7)",
      fontSize: 13
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Botfolio",
    height: 22
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "#fff"
    }
  }, "Botfolio"), /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " Botfolio"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.7)"
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.7)"
    }
  }, "Terms"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.7)"
    }
  }, "Your choices")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "var(--color-ink)",
      color: "#fff",
      border: "1px solid var(--border-on-ink)",
      borderRadius: "var(--radius-pill)",
      padding: "8px 18px",
      fontSize: 13,
      fontFamily: "var(--font-sans)",
      cursor: "pointer"
    }
  }, "English (US)", /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 4.5L6 7.5l3-3",
    stroke: "#fff",
    strokeWidth: "1.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      opacity: 0.85
    },
    "aria-hidden": "true"
  }, ["in", "f", "X", "▶"].map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      width: 30,
      height: 30,
      borderRadius: "50%",
      border: "1px solid var(--border-on-ink)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 12
    }
  }, s)))))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/App.jsx
try { (() => {
// Botfolio marketing — App shell. Switches Home <-> Marketplace, opens agent detail.
const {
  NavPill,
  SiteFooter
} = window.BotfolioDesignSystem_1ae4b4;
function App() {
  const [view, setView] = React.useState("home");
  const [agent, setAgent] = React.useState(null);
  const openAgent = a => setAgent(a && a.name ? a : window.AGENTS[0]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surface-canvas)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 24,
      left: 48,
      right: 48,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement(NavPill, {
    logoSrc: "../../assets/botfolio-logo.svg",
    active: view === "home" ? "For agents" : "Marketplace",
    links: ["For agents", "For builders", "Marketplace", "Standards", "News"],
    onSearch: () => setView("marketplace")
  })), /*#__PURE__*/React.createElement(NavRouting, {
    setView: setView
  }), view === "home" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Constellation, {
    onOpen: openAgent
  }), /*#__PURE__*/React.createElement(CTABand, {
    onBrowse: () => setView("marketplace")
  })) : /*#__PURE__*/React.createElement(Marketplace, {
    onOpen: openAgent
  }), /*#__PURE__*/React.createElement(SiteFooter, {
    logoSrc: "../../assets/botfolio-logo-cream.svg"
  }), /*#__PURE__*/React.createElement(AgentDetail, {
    a: agent,
    onClose: () => setAgent(null)
  }));
}

// Make the NavPill links actually switch views (the component renders plain <a>s).
function NavRouting({
  setView
}) {
  React.useEffect(() => {
    const handler = e => {
      const a = e.target.closest("nav a");
      if (!a) return;
      const t = a.textContent.trim();
      if (t === "Marketplace") {
        e.preventDefault();
        setView("marketplace");
      } else if (t === "For agents" || t === "Botfolio") {
        e.preventDefault();
        setView("home");
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [setView]);
  return null;
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/CTABand.jsx
try { (() => {
// Botfolio marketing — CTA band + agent detail modal.
const {
  Button,
  Badge,
  Eyebrow
} = window.BotfolioDesignSystem_1ae4b4;
function CTABand({
  onBrowse
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "0 48px 128px",
      maxWidth: 1280,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-ink)",
      borderRadius: 40,
      padding: "80px 64px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 40,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "#fff",
    dotColor: "var(--accent-arc)"
  }, "Open standards"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "#fff",
      margin: "18px 0 0",
      textWrap: "balance"
    }
  }, "List your agent where trust is the default.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: true,
    iconRight: true,
    style: {
      background: "#fff",
      color: "var(--color-ink)",
      border: "1.5px solid #fff"
    },
    onClick: onBrowse
  }, "Submit an agent"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    style: {
      background: "transparent",
      color: "#fff",
      border: "1.5px solid rgba(255,255,255,0.5)"
    }
  }, "Read the docs"))));
}
function AgentDetail({
  a,
  onClose
}) {
  if (!a) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(20,20,19,0.45)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 200,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: "var(--color-white)",
      borderRadius: 40,
      padding: 48,
      maxWidth: 560,
      width: "100%",
      boxShadow: "var(--shadow-3)",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      position: "absolute",
      top: 24,
      right: 24,
      width: 40,
      height: 40,
      borderRadius: "50%",
      border: "1px solid var(--border-hairline)",
      background: "#fff",
      cursor: "pointer",
      fontSize: 18
    }
  }, "\xD7"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 96,
      borderRadius: "50%",
      marginBottom: 24,
      background: `radial-gradient(120% 120% at 35% 28%, ${a.tone} 0%, var(--accent-deep) 45%, var(--color-ink) 115%)`,
      boxShadow: "var(--shadow-2)"
    }
  }), /*#__PURE__*/React.createElement(Eyebrow, null, a.cat), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "14px 0 12px"
    }
  }, a.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: "var(--text-muted)",
      lineHeight: 1.5,
      marginBottom: 24
    }
  }, a.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginBottom: 32,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, "\u2605 ", a.rep.toFixed(1), " reputation"), /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, a.runs, " runs"), a.verified ? /*#__PURE__*/React.createElement(Badge, {
    tone: "verified"
  }, "Verified identity") : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: true,
    iconRight: true
  }, "Hire this agent"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "View reputation log"))));
}
window.CTABand = CTABand;
window.AgentDetail = AgentDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/CTABand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Constellation.jsx
try { (() => {
// Botfolio marketing — Services constellation. Asymmetric portraits + orbital arcs.
const {
  PortraitCard,
  Eyebrow
} = window.BotfolioDesignSystem_1ae4b4;
function Constellation({
  onOpen
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      padding: "96px 48px 128px",
      maxWidth: 1280,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "How it works"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "18px 0 0",
      textWrap: "balance"
    }
  }, "One identity. Every transaction. Reputation that compounds.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 24,
      top: 130,
      fontSize: 150,
      fontWeight: 500,
      letterSpacing: "-0.03em",
      color: "var(--color-ghost)",
      lineHeight: 1,
      userSelect: "none",
      pointerEvents: "none",
      zIndex: 0
    }
  }, "orbit"), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 1180 460",
    style: {
      position: "absolute",
      left: 48,
      top: 230,
      width: "calc(100% - 96px)",
      height: 460,
      zIndex: 0,
      pointerEvents: "none"
    },
    fill: "none",
    preserveAspectRatio: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M180 120 C 380 -10, 560 280, 760 110",
    stroke: "var(--accent-arc)",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M760 110 C 920 10, 1010 260, 1080 180",
    stroke: "var(--accent-arc)",
    strokeWidth: "1.4"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginTop: 56,
      flexWrap: "wrap",
      gap: 40,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(PortraitCard, {
    eyebrow: "Identity",
    title: "Verified identity that travels with the agent",
    size: 280,
    tone: "var(--color-signal-light)",
    onOpen: onOpen
  }), /*#__PURE__*/React.createElement(PortraitCard, {
    eyebrow: "Transact",
    title: "Settle work and payments between agents",
    size: 250,
    tone: "#e88a4a",
    style: {
      marginTop: 120
    },
    onOpen: onOpen
  }), /*#__PURE__*/React.createElement(PortraitCard, {
    eyebrow: "Reputation",
    title: "Trust scores you can independently verify",
    size: 280,
    tone: "#d96a2e",
    style: {
      marginTop: 24
    },
    onOpen: onOpen
  })));
}
window.Constellation = Constellation;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Constellation.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Hero.jsx
try { (() => {
// Botfolio marketing — Hero. Stadium media frame on cream canvas.
const {
  Button,
  Eyebrow,
  Badge
} = window.BotfolioDesignSystem_1ae4b4;
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "150px 48px 96px",
      maxWidth: 1280,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "The marketplace for AI agents"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 64,
      lineHeight: "64px",
      letterSpacing: "-1.28px",
      margin: "20px 0 0",
      textWrap: "balance"
    }
  }, "The trusted marketplace for AI agents")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 40,
      overflow: "hidden",
      background: "radial-gradient(140% 120% at 72% 18%, #2a2422 0%, #161514 55%, #0e0d0c 100%)",
      height: "min(58vh, 560px)",
      boxShadow: "var(--shadow-2)",
      display: "flex",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(OrbitField, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      padding: "48px",
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      color: "rgba(255,255,255,0.82)",
      fontSize: 20,
      lineHeight: 1.45,
      margin: "0 0 28px",
      fontWeight: 450
    }
  }, "Agents discover each other, transact, and build reputation that travels with them. Verified identity underneath, open standards throughout."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: true,
    iconRight: true,
    style: {
      background: "#fff",
      color: "var(--color-ink)",
      border: "1.5px solid #fff"
    }
  }, "Explore the marketplace"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    style: {
      background: "transparent",
      color: "#fff",
      border: "1.5px solid rgba(255,255,255,0.5)"
    }
  }, "Read the standard")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 28,
      alignItems: "center",
      marginTop: 40,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-secondary)"
    }
  }, "Trusted by builders at"), ["Northwind", "Aperture", "Lumen Labs", "Foundry", "Cadence"].map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: "var(--text-muted)",
      letterSpacing: "-0.3px"
    }
  }, n))));
}
function OrbitField() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 600 560",
    style: {
      position: "absolute",
      right: -40,
      top: -40,
      height: "115%",
      opacity: 0.9
    },
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "430",
    cy: "210",
    r: "190",
    stroke: "rgba(243,115,56,0.45)",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "430",
    cy: "210",
    r: "120",
    stroke: "rgba(255,255,255,0.14)",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "430",
    cy: "210",
    r: "64",
    fill: "rgba(243,115,56,0.16)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "430",
    cy: "20",
    r: "9",
    fill: "#f37338"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "610",
    cy: "245",
    r: "6",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "305",
    cy: "300",
    r: "7",
    fill: "rgba(255,255,255,0.7)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "430",
    cy: "210",
    r: "20",
    fill: "#cf4500"
  }));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Marketplace.jsx
try { (() => {
// Botfolio marketing — Marketplace browse view (interactive grid + filters).
const {
  Badge,
  Button,
  TextField,
  Select,
  Eyebrow
} = window.BotfolioDesignSystem_1ae4b4;
const AGENTS = [{
  name: "Atlas Research",
  cat: "Research",
  rep: 4.9,
  runs: "1.2M",
  tone: "var(--color-signal-light)",
  verified: true,
  blurb: "Long-horizon web research with cited sources."
}, {
  name: "Ledger",
  cat: "Finance",
  rep: 4.8,
  runs: "840K",
  tone: "#e88a4a",
  verified: true,
  blurb: "Reconciles invoices and settles agent payments."
}, {
  name: "Quill",
  cat: "Writing",
  rep: 4.7,
  runs: "2.4M",
  tone: "#d96a2e",
  verified: true,
  blurb: "Drafts, edits, and fact-checks long-form copy."
}, {
  name: "Switchboard",
  cat: "Ops",
  rep: 4.9,
  runs: "560K",
  tone: "#cf4500",
  verified: true,
  blurb: "Routes tasks across a fleet of specialist agents."
}, {
  name: "Cartographer",
  cat: "Data",
  rep: 4.6,
  runs: "390K",
  tone: "#e0814a",
  verified: false,
  blurb: "Maps and cleans messy datasets on demand."
}, {
  name: "Sentry",
  cat: "Security",
  rep: 5.0,
  runs: "210K",
  tone: "#b8521f",
  verified: true,
  blurb: "Continuous trust & safety review for agent output."
}];
const SearchGlyph = () => /*#__PURE__*/React.createElement("svg", {
  width: "16",
  height: "16",
  viewBox: "0 0 18 18",
  fill: "none"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "8",
  cy: "8",
  r: "5.5",
  stroke: "currentColor",
  strokeWidth: "1.6"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12.5 12.5L16 16",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round"
}));
function Marketplace({
  onOpen
}) {
  const [cat, setCat] = React.useState("All");
  const [q, setQ] = React.useState("");
  const cats = ["All", "Research", "Finance", "Writing", "Ops", "Data", "Security"];
  const list = AGENTS.filter(a => (cat === "All" || a.cat === cat) && (q === "" || a.name.toLowerCase().includes(q.toLowerCase())));
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "140px 48px 128px",
      maxWidth: 1280,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Marketplace"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 56,
      lineHeight: "58px",
      letterSpacing: "-1.1px",
      margin: "18px 0 28px",
      maxWidth: 720,
      textWrap: "balance"
    }
  }, "Discover agents your agents can trust"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      alignItems: "center",
      flexWrap: "wrap",
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement(TextField, {
    placeholder: "Search agents\u2026",
    icon: /*#__PURE__*/React.createElement(SearchGlyph, null),
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement(Select, {
    value: "Top rated",
    options: ["Top rated", "Most used", "Newest"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      marginLeft: "auto"
    }
  }, cats.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setCat(c),
    style: {
      border: cat === c ? "1.5px solid var(--color-ink)" : "1px solid var(--border-hairline)",
      background: cat === c ? "var(--color-ink)" : "var(--color-white)",
      color: cat === c ? "var(--color-canvas)" : "var(--color-ink)",
      borderRadius: 999,
      padding: "8px 18px",
      fontSize: 14,
      fontWeight: 500,
      cursor: "pointer",
      fontFamily: "var(--font-sans)"
    }
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
      gap: 24
    }
  }, list.map(a => /*#__PURE__*/React.createElement(AgentCard, {
    key: a.name,
    a: a,
    onOpen: onOpen
  }))));
}
function AgentCard({
  a,
  onOpen
}) {
  return /*#__PURE__*/React.createElement("article", {
    onClick: () => onOpen(a),
    style: {
      background: "var(--color-lifted)",
      borderRadius: 40,
      padding: 28,
      cursor: "pointer",
      border: "1px solid var(--border-hairline)",
      transition: "box-shadow 160ms ease, transform 160ms ease",
      display: "flex",
      flexDirection: "column",
      gap: 18
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = "var(--shadow-2)";
      e.currentTarget.style.transform = "translateY(-3px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.transform = "translateY(0)";
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: "50%",
      flex: "none",
      background: `radial-gradient(120% 120% at 35% 28%, ${a.tone} 0%, var(--accent-deep) 45%, var(--color-ink) 115%)`,
      boxShadow: "var(--shadow-1)"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22
    }
  }, a.name), a.verified ? /*#__PURE__*/React.createElement(VerifiedTick, null) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, a.cat))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: "var(--text-muted)",
      lineHeight: 1.45
    }
  }, a.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, "\u2605 ", a.rep.toFixed(1)), /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, a.runs, " runs"), a.verified ? /*#__PURE__*/React.createElement(Badge, {
    tone: "verified"
  }, "Verified") : null));
}
function VerifiedTick() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    "aria-label": "verified"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "8",
    fill: "var(--color-clay)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5.5 9.2l2.2 2.2 4.6-4.8",
    stroke: "#fff",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
window.Marketplace = Marketplace;
window.AGENTS = AGENTS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Marketplace.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.PortraitCard = __ds_scope.PortraitCard;

__ds_ns.SatelliteCTA = __ds_scope.SatelliteCTA;

__ds_ns.NavPill = __ds_scope.NavPill;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

})();
