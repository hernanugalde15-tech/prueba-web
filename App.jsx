import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu, X, Search, ChevronRight, Phone, Mail, MapPin, Clock,
  Droplets, Wrench, SlidersHorizontal, Zap, Waves, Database,
  Recycle, Boxes, ShieldCheck, Headset, Timer, ClipboardCheck,
  MessageCircle, Send, CheckCircle2, ArrowRight, Building2
} from "lucide-react";

/* =========================================================================
   CONFIG — edit these values once you have Hidrovial's real business info
   ========================================================================= */
const CONFIG = {
  WHATSAPP_NUMBER: "56900000000", // <-- reemplazar por el número real (formato: 56 9 XXXX XXXX, sin '+' ni espacios)
  WHATSAPP_MESSAGE: "Hola, quiero cotizar productos Hidrovial.",
  EMAIL: "[CORREO]",
  PHONE: "[TELÉFONO]",
  ADDRESS: "[DIRECCIÓN]",
  HOURS: "[HORARIO DE ATENCIÓN]",
};
const waLink = (msg) =>
  `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

/* =========================================================================
   DATA — moverlo a products.ts / categories.ts cuando se divida el proyecto
   ========================================================================= */
const CATEGORIES = [
  { id: "tuberias", name: "Tuberías", icon: Droplets, desc: "PVC, HDPE, PPR y otras soluciones para conducción de fluidos." },
  { id: "fittings", name: "Fittings", icon: Wrench, desc: "Codos, tees, coplas, reducciones, adaptadores y conexiones." },
  { id: "valvulas", name: "Válvulas", icon: SlidersHorizontal, desc: "Soluciones para control y regulación de flujo." },
  { id: "bombas", name: "Motobombas y bombas", icon: Zap, desc: "Equipos para impulsión y manejo de agua." },
  { id: "mangueras", name: "Mangueras", icon: Waves, desc: "Mangueras para aplicaciones industriales, agrícolas y domiciliarias." },
  { id: "estanques", name: "Estanques", icon: Database, desc: "Soluciones para almacenamiento de agua y otros líquidos." },
  { id: "fosas", name: "Fosas sépticas", icon: Recycle, desc: "Soluciones para tratamiento y almacenamiento de aguas servidas." },
  { id: "accesorios", name: "Accesorios hidráulicos", icon: Boxes, desc: "Amplia variedad de complementos para instalaciones." },
];

const PRODUCTS = [
  { id: "p01", nombre: "Tubo PVC-U Sanitario", categoria: "tuberias", descripcion: "Tubería para redes de desagüe y alcantarillado domiciliario e industrial.", especificaciones: ["Diámetros de 50 a 200 mm", "Norma NCh399", "Largo 3 y 6 m"], destacado: true },
  { id: "p02", nombre: "Tubo PVC Presión", categoria: "tuberias", descripcion: "Tubería para redes de agua potable y sistemas presurizados.", especificaciones: ["Clase 10 y 6 kgf/cm²", "Diámetros de 20 a 315 mm", "Norma NCh399/1"], destacado: true },
  { id: "p03", nombre: "Tubo HDPE", categoria: "tuberias", descripcion: "Polietileno de alta densidad para conducción de agua e impulsión.", especificaciones: ["PE100", "Diámetros de 20 a 400 mm", "Rollos y barras"], destacado: false },
  { id: "p04", nombre: "Codo PVC 90°", categoria: "fittings", descripcion: "Cambio de dirección para instalaciones de agua potable y sanitarias.", especificaciones: ["Ángulos 45° y 90°", "Encolado / roscado", "Diámetros 20 a 110 mm"], destacado: false },
  { id: "p05", nombre: "Tee PVC", categoria: "fittings", descripcion: "Conexión en derivación para ramificar líneas de agua.", especificaciones: ["Diámetros 20 a 160 mm", "Encolado", "Uso sanitario y presión"], destacado: false },
  { id: "p06", nombre: "Válvula de Bola", categoria: "valvulas", descripcion: "Corte rápido de flujo para redes de agua potable e industriales.", especificaciones: ["PVC y bronce", "1/2\" a 4\"", "Paso total"], destacado: true },
  { id: "p07", nombre: "Válvula de Compuerta", categoria: "valvulas", descripcion: "Regulación y corte de flujo para instalaciones de mayor exigencia.", especificaciones: ["Bronce / fierro fundido", "2\" a 8\"", "Vástago ascendente"], destacado: false },
  { id: "p08", nombre: "Motobomba", categoria: "bombas", descripcion: "Equipo para impulsión de agua en proyectos de riego y abastecimiento.", especificaciones: ["Motor a bencina o eléctrico", "Distintos caudales", "Uso agrícola e industrial"], destacado: true },
  { id: "p09", nombre: "Manguera Industrial", categoria: "mangueras", descripcion: "Manguera de alta resistencia para uso industrial y de obra.", especificaciones: ["1/2\" a 3\"", "Refuerzo textil", "Rollos de 50 y 100 m"], destacado: false },
  { id: "p10", nombre: "Estanque de Agua", categoria: "estanques", descripcion: "Almacenamiento de agua para proyectos domiciliarios y rurales.", especificaciones: ["500 a 10.000 L", "Polietileno rotomoldeado", "Vertical / horizontal"], destacado: true },
  { id: "p11", nombre: "Fosa Séptica", categoria: "fosas", descripcion: "Tratamiento primario de aguas servidas en zonas sin alcantarillado.", especificaciones: ["600 a 3.000 L", "Polietileno de alta resistencia", "Fácil instalación"], destacado: false },
  { id: "p12", nombre: "Adaptador PVC", categoria: "accesorios", descripcion: "Conexión entre tramos roscados y encolados.", especificaciones: ["Macho y hembra", "1/2\" a 2\"", "PVC clase 10"], destacado: false },
];

const SOLUTIONS = [
  { name: "Agua potable", desc: "Materiales para redes de distribución y arranques domiciliarios." },
  { name: "Alcantarillado", desc: "Tuberías y accesorios para redes de aguas servidas." },
  { name: "Riego", desc: "Soluciones para riego tecnificado agrícola y de jardines." },
  { name: "Construcción", desc: "Materiales hidráulicos para obras nuevas y remodelaciones." },
  { name: "Industria", desc: "Componentes para procesos industriales que requieren fluidos." },
  { name: "Agricultura", desc: "Equipos e insumos para proyectos agrícolas y ganaderos." },
  { name: "Proyectos hidráulicos", desc: "Asesoría y materiales para proyectos de mayor envergadura." },
];

const WHY_US = [
  { icon: Boxes, title: "Amplio catálogo", text: "Productos para diferentes necesidades hidráulicas y sanitarias." },
  { icon: Headset, title: "Asesoría personalizada", text: "Te ayudamos a encontrar la solución adecuada para tu proyecto." },
  { icon: Timer, title: "Cotizaciones rápidas", text: "Solicita tus productos y recibe una cotización de manera sencilla." },
  { icon: Building2, title: "Soluciones para proyectos", text: "Atendemos a clientes particulares, empresas y proyectos." },
  { icon: ShieldCheck, title: "Calidad y confianza", text: "Trabajamos con productos y proveedores orientados a soluciones confiables." },
];

/* =========================================================================
   HOOK — scroll reveal
   ========================================================================= */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* =========================================================================
   BLUEPRINT DIVIDER — signature motif: engineering dimension-line rule
   ========================================================================= */
function BlueprintRule({ label }) {
  return (
    <div className="flex items-center gap-3 w-full select-none" aria-hidden="true">
      <span style={{ width: 8, height: 8, border: "1.5px solid var(--hv-blue)" }} />
      <div style={{ flex: 1, height: 1, background: "var(--hv-line)" }} />
      {label && (
        <span
          className="text-xs tracking-[0.25em] uppercase"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--hv-blue)" }}
        >
          {label}
        </span>
      )}
      <div style={{ flex: 1, height: 1, background: "var(--hv-line)" }} />
      <span style={{ width: 8, height: 8, border: "1.5px solid var(--hv-blue)" }} />
    </div>
  );
}

/* =========================================================================
   HERO SCHEMATIC — SVG technical drawing (pipe flange + dimension lines)
   ========================================================================= */
function HeroSchematic() {
  return (
    <svg viewBox="0 0 560 560" className="w-full h-auto" role="img" aria-label="Esquema técnico de conducción de agua">
      <defs>
        <linearGradient id="pipeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E8FC4" />
          <stop offset="100%" stopColor="#0F4C68" />
        </linearGradient>
      </defs>
      {/* grid */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={"h" + i} x1="0" y1={i * 70} x2="560" y2={i * 70} stroke="#F2F5F7" strokeOpacity="0.12" strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={"v" + i} x1={i * 70} y1="0" x2={i * 70} y2="560" stroke="#F2F5F7" strokeOpacity="0.12" strokeWidth="1" />
      ))}

      {/* horizontal main pipe */}
      <rect x="60" y="250" width="440" height="42" rx="4" fill="url(#pipeGrad)" opacity="0.92" />
      <rect x="60" y="250" width="440" height="8" fill="#5FB8D9" opacity="0.5" />

      {/* flange left */}
      <rect x="40" y="236" width="20" height="70" rx="2" fill="#0A2E45" stroke="#5FB8D9" strokeWidth="1.5" />
      {/* elbow up */}
      <path d="M 380 250 v -90 a 40 40 0 0 1 40 -40 h 60" fill="none" stroke="url(#pipeGrad)" strokeWidth="42" strokeLinecap="round" />
      <path d="M 380 250 v -90 a 40 40 0 0 1 40 -40 h 60" fill="none" stroke="#5FB8D9" strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />

      {/* valve on branch */}
      <g transform="translate(460,120)">
        <rect x="-14" y="-14" width="28" height="28" fill="#0A2E45" stroke="#E8871E" strokeWidth="2" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#E8871E" strokeWidth="2.5" />
        <line x1="0" y1="-24" x2="0" y2="24" stroke="#E8871E" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* dimension line under main pipe */}
      <line x1="60" y1="330" x2="500" y2="330" stroke="#5FB8D9" strokeWidth="1" />
      <line x1="60" y1="322" x2="60" y2="338" stroke="#5FB8D9" strokeWidth="1" />
      <line x1="500" y1="322" x2="500" y2="338" stroke="#5FB8D9" strokeWidth="1" />
      <text x="280" y="352" textAnchor="middle" fill="#5FB8D9" fontSize="13" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1">
        DN 20 — DN 400
      </text>

      {/* callout labels */}
      <g fontFamily="'IBM Plex Mono', monospace" fontSize="12" fill="#F2F5F7" opacity="0.85">
        <line x1="120" y1="250" x2="120" y2="180" stroke="#F2F5F7" strokeOpacity="0.4" />
        <text x="126" y="176">TUBERÍA HDPE</text>

        <line x1="460" y1="106" x2="500" y2="70" stroke="#F2F5F7" strokeOpacity="0.4" />
        <text x="504" y="66">VÁLVULA DE PASO</text>

        <line x1="50" y1="271" x2="20" y2="330" stroke="#F2F5F7" strokeOpacity="0.4" />
        <text x="10" y="346">FLANGE</text>
      </g>
    </svg>
  );
}

/* =========================================================================
   PRODUCT CARD
   ========================================================================= */
function ProductCard({ product, onQuote }) {
  const cat = CATEGORIES.find((c) => c.id === product.categoria);
  const Icon = cat ? cat.icon : Boxes;
  return (
    <div
      className="group flex flex-col rounded-md overflow-hidden border transition-all duration-300 hover:-translate-y-1"
      style={{ borderColor: "var(--hv-line)", background: "#fff", boxShadow: "0 1px 2px rgba(10,46,69,0.06)" }}
    >
      <div
        className="h-40 flex items-center justify-center relative"
        style={{ background: "linear-gradient(135deg, #0F4C68, #0A2E45)" }}
      >
        <Icon size={44} color="#5FB8D9" strokeWidth={1.4} />
        {product.destacado && (
          <span
            className="absolute top-2 left-2 text-[10px] tracking-widest uppercase px-2 py-1 rounded-sm"
            style={{ background: "#E8871E", color: "#fff", fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Destacado
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--hv-blue)", fontFamily: "'IBM Plex Mono', monospace" }}>
          {cat ? cat.name : ""}
        </span>
        <h3 className="text-lg font-semibold mb-1" style={{ color: "var(--hv-ink)", fontFamily: "'Space Grotesk', sans-serif" }}>
          {product.nombre}
        </h3>
        <p className="text-sm mb-3 flex-1" style={{ color: "#4A5C66" }}>{product.descripcion}</p>
        <ul className="mb-4 space-y-1">
          {product.especificaciones.slice(0, 3).map((s, i) => (
            <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: "#647884", fontFamily: "'IBM Plex Mono', monospace" }}>
              <span style={{ color: "var(--hv-blue)" }}>—</span> {s}
            </li>
          ))}
        </ul>
        <button
          onClick={() => onQuote(product.nombre)}
          className="mt-auto inline-flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
          style={{ background: "var(--hv-navy)", color: "#fff" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hv-blue)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--hv-navy)")}
        >
          Solicitar cotización <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   MAIN APP
   ========================================================================= */
export default function HidrovialSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("todos");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ nombre: "", empresa: "", telefono: "", correo: "", ciudad: "", productos: "", cantidad: "", mensaje: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleQuote = useCallback((productName) => {
    setForm((f) => ({ ...f, productos: productName }));
    setSubmitted(false);
    setTimeout(() => scrollTo("cotizacion"), 30);
  }, []);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "todos" || p.categoria === activeCategory;
    const matchesSearch = p.nombre.toLowerCase().includes(search.toLowerCase()) || p.descripcion.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "Ingresa tu nombre.";
    if (!form.telefono.trim()) e.telefono = "Ingresa un teléfono de contacto.";
    if (!form.correo.trim()) e.correo = "Ingresa tu correo electrónico.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Ingresa un correo válido.";
    if (!form.productos.trim()) e.productos = "Cuéntanos qué productos necesitas.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!validate()) return;
    // TODO: conectar a backend / servicio de formularios / correo (ver instrucciones)
    console.log("Cotización solicitada:", form);
    setSubmitted(true);
    setForm({ nombre: "", empresa: "", telefono: "", correo: "", ciudad: "", productos: "", cantidad: "", mensaje: "" });
  };

  const navLinks = [
    { id: "inicio", label: "Inicio" },
    { id: "productos", label: "Productos" },
    { id: "soluciones", label: "Soluciones" },
    { id: "nosotros", label: "Nosotros" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "var(--hv-ink)", background: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        :root {
          --hv-navy: #0A2E45;
          --hv-navy-deep: #071F30;
          --hv-blue: #0F4C68;
          --hv-blue-bright: #2E8FC4;
          --hv-blue-light: #5FB8D9;
          --hv-ink: #10222C;
          --hv-paper: #ffffff;
          --hv-mist: #F2F5F7;
          --hv-line: #E1E8EC;
          --hv-accent: #E8871E;
        }
        html { scroll-behavior: smooth; }
        ::selection { background: var(--hv-blue-light); color: #fff; }
        button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
          outline: 2px solid var(--hv-accent); outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
        .hv-input {
          width: 100%; padding: 0.7rem 0.9rem; border: 1px solid var(--hv-line); border-radius: 4px;
          font-size: 0.9rem; background: #fff; color: var(--hv-ink);
        }
        .hv-input:focus { border-color: var(--hv-blue-bright); }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
      `}</style>

      {/* ================= HEADER ================= */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(10,46,69,0.97)" : "rgba(10,46,69,0.88)",
          backdropFilter: "blur(6px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("inicio")} className="flex items-center gap-2" aria-label="Hidrovial - Inicio">
            <div style={{ width: 30, height: 30, border: "2px solid #5FB8D9", position: "relative" }} className="flex items-center justify-center">
              <div style={{ width: 10, height: 10, background: "#5FB8D9" }} />
            </div>
            <span className="text-xl font-bold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#fff" }}>
              HIDROVIAL
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm font-medium transition-colors"
                style={{ color: "#CFE3EE" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#CFE3EE")}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => scrollTo("cotizacion")}
              className="text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
              style={{ background: "var(--hv-accent)", color: "#fff" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#c96f11")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--hv-accent)")}
            >
              Solicitar cotización
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMenuOpen((v) => !v)} aria-label="Abrir menú">
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-5 pb-5 flex flex-col gap-1" style={{ background: "var(--hv-navy-deep)" }}>
            {navLinks.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left py-3 text-sm font-medium border-b" style={{ color: "#CFE3EE", borderColor: "rgba(255,255,255,0.08)" }}>
                {l.label}
              </button>
            ))}
            <button onClick={() => scrollTo("cotizacion")} className="mt-3 text-sm font-semibold px-5 py-3 rounded-sm" style={{ background: "var(--hv-accent)", color: "#fff" }}>
              Solicitar cotización
            </button>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" style={{ background: "linear-gradient(180deg, var(--hv-navy-deep), var(--hv-navy) 60%)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="inline-block text-xs tracking-[0.25em] uppercase mb-5 px-3 py-1.5 rounded-sm" style={{ color: "#5FB8D9", border: "1px solid rgba(95,184,217,0.4)", fontFamily: "'IBM Plex Mono', monospace" }}>
              Distribución técnica de materiales hidráulicos
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6" style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>
              Soluciones para la conducción de agua y proyectos hidráulicos
            </h1>
            <p className="text-base md:text-lg mb-8" style={{ color: "#B9CEDA" }}>
              Materiales, tuberías, fittings, válvulas, bombas y soluciones hidráulicas para proyectos de todo tipo.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button onClick={() => scrollTo("productos")} className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-sm" style={{ background: "#fff", color: "var(--hv-navy)" }}>
                Ver productos <ChevronRight size={16} />
              </button>
              <button onClick={() => scrollTo("cotizacion")} className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-sm" style={{ background: "var(--hv-accent)", color: "#fff" }}>
                Solicitar cotización <ArrowRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4 max-w-md">
              {["Calidad", "Asesoría", "Cotizaciones", "Despachos"].map((t) => (
                <div key={t} className="text-center border-t pt-3" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                  <span className="text-xs" style={{ color: "#8FAEBD", fontFamily: "'IBM Plex Mono', monospace" }}>{t}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{ animation: "floatY 6s ease-in-out infinite" }}>
              <HeroSchematic />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CATEGORÍAS ================= */}
      <section id="productos" className="py-20 md:py-28" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <BlueprintRule label="Catálogo" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Nuestros productos</h2>
            <p className="text-base max-w-xl mb-12" style={{ color: "#4A5C66" }}>
              Encuentra los materiales que necesitas para tus proyectos hidráulicos y sanitarios.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.id} delay={i * 60}>
                  <div className="h-full flex flex-col p-6 rounded-md border transition-all duration-300 hover:shadow-lg hover:-translate-y-1" style={{ borderColor: "var(--hv-line)", background: "var(--hv-mist)" }}>
                    <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-5" style={{ background: "var(--hv-navy)" }}>
                      <Icon size={22} color="#5FB8D9" strokeWidth={1.6} />
                    </div>
                    <h3 className="text-base font-semibold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{c.name}</h3>
                    <p className="text-sm mb-5 flex-1" style={{ color: "#4A5C66" }}>{c.desc}</p>
                    <button
                      onClick={() => { setActiveCategory(c.id); scrollTo("catalogo"); }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: "var(--hv-blue-bright)" }}
                    >
                      Ver productos <ChevronRight size={15} />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CATÁLOGO ================= */}
      <section id="catalogo" className="py-20 md:py-28" style={{ background: "var(--hv-mist)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Catálogo de productos</h2>
          </Reveal>

          <Reveal>
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" color="#647884" />
                <input
                  className="hv-input pl-10"
                  placeholder="¿Qué producto estás buscando?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-10">
              <button
                onClick={() => setActiveCategory("todos")}
                className="text-xs font-semibold px-4 py-2 rounded-full border transition-colors"
                style={activeCategory === "todos" ? { background: "var(--hv-navy)", color: "#fff", borderColor: "var(--hv-navy)" } : { background: "#fff", color: "var(--hv-ink)", borderColor: "var(--hv-line)" }}
              >
                Todos
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className="text-xs font-semibold px-4 py-2 rounded-full border transition-colors"
                  style={activeCategory === c.id ? { background: "var(--hv-navy)", color: "#fff", borderColor: "var(--hv-navy)" } : { background: "#fff", color: "var(--hv-ink)", borderColor: "var(--hv-line)" }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </Reveal>

          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 80}>
                  <ProductCard product={p} onQuote={handleQuote} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p style={{ color: "#647884" }}>No encontramos productos con ese criterio. Prueba con otra búsqueda o categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* ================= POR QUÉ HIDROVIAL ================= */}
      <section id="nosotros" className="py-20 md:py-28" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <BlueprintRule label="Nosotros" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-12" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Por qué Hidrovial</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {WHY_US.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.title} delay={i * 70}>
                  <div className="h-full p-6 rounded-md" style={{ background: "var(--hv-navy)" }}>
                    <Icon size={26} color="#E8871E" strokeWidth={1.6} className="mb-4" />
                    <h3 className="text-sm font-semibold mb-2" style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>{w.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "#B9CEDA" }}>{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SOLUCIONES ================= */}
      <section id="soluciones" className="py-20 md:py-28" style={{ background: "var(--hv-mist)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <BlueprintRule label="Aplicaciones" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-12" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Soluciones para cada proyecto</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <div className="h-full rounded-md overflow-hidden border" style={{ borderColor: "var(--hv-line)", background: "#fff" }}>
                  <div className="h-28 flex items-center justify-center" style={{ background: `linear-gradient(135deg, #0F4C68, #0A2E45)` }}>
                    <Droplets size={26} color="#5FB8D9" strokeWidth={1.4} />
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-semibold mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.name}</h3>
                    <p className="text-xs" style={{ color: "#4A5C66" }}>{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA PROYECTOS ================= */}
      <section className="py-20 md:py-24" style={{ background: "linear-gradient(120deg, var(--hv-navy-deep), var(--hv-blue))" }}>
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <Building2 size={32} color="#5FB8D9" className="mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>¿Tienes un proyecto?</h2>
            <p className="text-base mb-8" style={{ color: "#CFE3EE" }}>
              Cuéntanos qué materiales necesitas y nuestro equipo puede ayudarte a preparar una cotización de acuerdo con los requerimientos de tu proyecto.
            </p>
            <button onClick={() => scrollTo("cotizacion")} className="inline-flex items-center gap-2 text-sm font-semibold px-7 py-3.5 rounded-sm" style={{ background: "var(--hv-accent)", color: "#fff" }}>
              Solicitar cotización <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ================= FORMULARIO COTIZACIÓN ================= */}
      <section id="cotizacion" className="py-20 md:py-28" style={{ background: "#fff" }}>
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Reveal>
            <BlueprintRule label="Cotización" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Solicita tu cotización</h2>
            <p className="text-base mb-10" style={{ color: "#4A5C66" }}>
              Completa el formulario y nuestro equipo te contactará a la brevedad, o cotiza directamente por WhatsApp.
            </p>
          </Reveal>

          <Reveal>
            {submitted && (
              <div className="mb-6 flex items-center gap-2 p-4 rounded-md" style={{ background: "#EAF7EE", color: "#1E7A3D" }}>
                <CheckCircle2 size={18} />
                <span className="text-sm font-medium">Tu solicitud fue registrada. Te contactaremos pronto.</span>
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Nombre *</label>
                <input className="hv-input" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                {errors.nombre && <p className="text-xs mt-1" style={{ color: "#C4392A" }}>{errors.nombre}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Empresa</label>
                <input className="hv-input" value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Teléfono *</label>
                <input className="hv-input" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
                {errors.telefono && <p className="text-xs mt-1" style={{ color: "#C4392A" }}>{errors.telefono}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Correo electrónico *</label>
                <input className="hv-input" value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />
                {errors.correo && <p className="text-xs mt-1" style={{ color: "#C4392A" }}>{errors.correo}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Ciudad</label>
                <input className="hv-input" value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Cantidad</label>
                <input className="hv-input" value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5">Productos que necesita *</label>
                <input className="hv-input" value={form.productos} onChange={(e) => setForm({ ...form, productos: e.target.value })} />
                {errors.productos && <p className="text-xs mt-1" style={{ color: "#C4392A" }}>{errors.productos}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5">Mensaje</label>
                <textarea rows={4} className="hv-input" value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} />
              </div>
              <div className="sm:col-span-2 flex flex-wrap gap-3 mt-2">
                <button type="submit" className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-sm" style={{ background: "var(--hv-navy)", color: "#fff" }}>
                  Solicitar cotización <Send size={15} />
                </button>
                <a
                  href={waLink(CONFIG.WHATSAPP_MESSAGE)}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-sm border"
                  style={{ borderColor: "#25A45A", color: "#1E7A3D" }}
                >
                  <MessageCircle size={16} /> Cotiza directamente por WhatsApp
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACTO ================= */}
      <section id="contacto" className="py-20 md:py-28" style={{ background: "var(--hv-mist)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12">
          <Reveal>
            <BlueprintRule label="Contacto" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Hablemos de tu proyecto</h2>
            <ul className="space-y-5">
              {[
                { icon: Phone, label: "Teléfono", value: CONFIG.PHONE },
                { icon: MessageCircle, label: "WhatsApp", value: "Cotiza por WhatsApp", link: waLink(CONFIG.WHATSAPP_MESSAGE) },
                { icon: Mail, label: "Correo", value: CONFIG.EMAIL },
                { icon: MapPin, label: "Dirección", value: CONFIG.ADDRESS },
                { icon: Clock, label: "Horario de atención", value: CONFIG.HOURS },
              ].map((row) => {
                const Icon = row.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0" style={{ background: "var(--hv-navy)" }}>
                      <Icon size={17} color="#5FB8D9" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "#647884", fontFamily: "'IBM Plex Mono', monospace" }}>{row.label}</p>
                      <p className="text-sm font-medium">{row.value}</p>
                    </div>
                  </div>
                );
                return (
                  <li key={row.label}>
                    {row.link ? <a href={row.link} target="_blank" rel="noopener noreferrer">{content}</a> : content}
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <div className="w-full h-full min-h-[320px] rounded-md flex items-center justify-center border" style={{ borderColor: "var(--hv-line)", background: "#E3EAEE" }}>
              <div className="text-center px-6">
                <MapPin size={26} color="#647884" className="mx-auto mb-2" />
                <p className="text-sm" style={{ color: "#647884" }}>Mapa — reemplazar por Google Maps embed con la dirección real de Hidrovial.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={{ background: "var(--hv-navy-deep)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="text-xl font-bold" style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>HIDROVIAL</span>
            <p className="text-sm mt-3" style={{ color: "#8FAEBD" }}>Soluciones para la conducción de agua y proyectos hidráulicos.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider mb-4" style={{ color: "#5FB8D9", fontFamily: "'IBM Plex Mono', monospace" }}>Productos</h4>
            <ul className="space-y-2">
              {["Tuberías", "Fittings", "Válvulas", "Bombas", "Mangueras", "Estanques", "Fosas sépticas"].map((t) => (
                <li key={t}><button onClick={() => scrollTo("catalogo")} className="text-sm" style={{ color: "#B9CEDA" }}>{t}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider mb-4" style={{ color: "#5FB8D9", fontFamily: "'IBM Plex Mono', monospace" }}>Empresa</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollTo("nosotros")} className="text-sm" style={{ color: "#B9CEDA" }}>Nosotros</button></li>
              <li><button onClick={() => scrollTo("contacto")} className="text-sm" style={{ color: "#B9CEDA" }}>Contacto</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider mb-4" style={{ color: "#5FB8D9", fontFamily: "'IBM Plex Mono', monospace" }}>Contacto</h4>
            <ul className="space-y-2 text-sm" style={{ color: "#B9CEDA" }}>
              <li>{CONFIG.PHONE}</li>
              <li>{CONFIG.EMAIL}</li>
              <li><a href={waLink(CONFIG.WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t py-6 text-center" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: "#647884" }}>© 2026 Hidrovial. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* ================= WHATSAPP FLOTANTE ================= */}
      <a
        href={waLink(CONFIG.WHATSAPP_MESSAGE)}
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 pl-4 pr-5 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105"
        style={{ background: "#25D366", color: "#fff" }}
        aria-label="Cotiza por WhatsApp"
      >
        <MessageCircle size={20} />
        <span className="text-sm font-semibold hidden sm:inline">Cotiza por WhatsApp</span>
      </a>
    </div>
  );
}
