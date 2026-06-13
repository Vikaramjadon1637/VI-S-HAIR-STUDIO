/* --- EXTENDED LUXURY VARIABLES & CORE RECONSTRUCTION --- */
:root {
    --canvas-dark: #030303;
    --panel-backing: #08080a;
    --gold-lux: #c8a66b;
    --gold-shimmer: #ebd7b3;
    --gold-shadow: #7e612f;
    --text-pure: #ffffff;
    --text-gray: #929297;
    --text-dark: #3a3a3c;
    --font-serif-luxury: 'Cormorant Garamond', Georgia, serif;
    --font-sans-clean: 'Montserrat', sans-serif;
    --cubic-luxury: cubic-bezier(0.16, 1, 0.3, 1);
}

/* --- SYSTEM OVERRIDES & GLOBAL CONFIGURATION --- */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    background-color: var(--canvas-dark);
    color: var(--text-pure);
    font-family: var(--font-sans-clean);
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    scroll-behavior: smooth;
    overflow-x: hidden;
}

body {
    overflow-x: hidden;
    background-color: var(--canvas-dark);
}

/* --- LUXURY LIQUID CURSOR COMPONENT --- */
#luxury-cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9999;
}

.cursor-dot {
    position: absolute;
    width: 6px;
    height: 6px;
    background: var(--gold-lux);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.3s, height 0.3s;
}

.cursor-wave {
    position: absolute;
    width: 34px;
    height: 34px;
    border: 1px solid rgba(200, 166, 107, 0.25);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: transform 0.08s ease-out, width 0.3s, height 0.3s;
}

/* --- WebGL CANVAS BACKDROP BACKING --- */
#silk-gl-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1;
    pointer-events: none;
}

/* --- GLOBAL NAVIGATION HEADER BAR --- */
.atelier-nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100px;
    z-index: 1000;
}

.nav-glass-backing {
    position: absolute;
    width: 100%;
    height: 100%;
    background: rgba(3, 3, 3, 0.65);
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.02);
    z-index: -1;
}

.nav-inner {
    max-width: 1700px;
    height: 100%;
    margin: 0 auto;
    padding: 0 4%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-logo-type {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    line-height: 0.95;
}

.nav-logo-type .main-title {
    font-family: var(--font-serif-luxury);
    font-size: 2rem;
    font-weight: 300;
    letter-spacing: 5px;
    color: var(--text-pure);
}

.nav-logo-type .sub-title {
    font-size: 0.55rem;
    font-weight: 200;
    letter-spacing: 7px;
    color: var(--gold-lux);
    margin-top: 5px;
}

.nav-links-cluster {
    display: flex;
    align-items: center;
    gap: 40px;
}

.nav-anchor {
    font-size: 0.75rem;
    font-weight: 300;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: var(--text-gray);
    text-decoration: none;
    transition: var(--cubic-luxury);
}

.nav-anchor:hover {
    color: var(--gold-shimmer);
}

.reserve-btn-premium {
    border: 1px solid var(--gold-lux);
    padding: 12px 28px;
    border-radius: 40px;
    color: var(--gold-lux);
    background: rgba(200, 166, 107, 0.02);
}

.reserve-btn-premium:hover {
    background: var(--gold-lux);
    color: var(--canvas-dark);
    box-shadow: 0 10px 25px rgba(200, 166, 107, 0.2);
}

/* --- HERO EDITORIAL DISPLAY CANVAS --- */
.luxury-hero {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 6%;
    position: relative;
}

.hero-asymmetric-grid {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    width: 100%;
    max-width: 1600px;
    margin: 0 auto;
}

.hero-left-editorial { width: 60%; }

.editorial-eyebrow {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 6px;
    color: var(--gold-lux);
    margin-bottom: 20px;
}

.hero-masked-title {
    font-family: var(--font-serif-luxury);
    font-size: calc(5rem + 5vw);
    font-weight: 300;
    line-height: 0.85;
    letter-spacing: -2px;
    background: linear-gradient(180deg, var(--text-pure) 40%, rgba(255,255,255,0.1) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.hero-submasked-title {
    font-family: var(--font-serif-luxury);
    font-size: calc(3.5rem + 3.5vw);
    font-weight: 300;
    line-height: 0.9;
    letter-spacing: 4px;
    color: var(--gold-lux);
    margin-top: 10px;
}

.hero-right-editorial {
    width: 32%;
    display: flex;
    flex-direction: column;
    gap: 40px;
    margin-bottom: 25px;
}

.hero-manifesto {
    font-size: 1rem;
    font-weight: 200;
    line-height: 1.8;
    color: var(--text-gray);
    letter-spacing: 0.5px;
}

.magnetic-gold-pill {
    position: relative;
    display: inline-flex;
    padding: 22px 48px;
    border-radius: 50px;
    background: var(--gold-lux);
    color: var(--canvas-dark);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 3px;
    text-decoration: none;
    overflow: hidden;
    transition: transform 0.3s var(--cubic-luxury);
}

.magnetic-gold-pill:hover {
    transform: scale(1.04) translateY(-2px);
    background: var(--gold-shimmer);
}

.hero-bottom-status-bar {
    position: absolute;
    bottom: 40px;
    left: 6%;
    right: 6%;
    display: flex;
    justify-content: space-between;
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: var(--text-dark);
    border-top: 1px solid rgba(255,255,255,0.03);
    padding-top: 25px;
}

.pulse-status-indicator {
    color: var(--gold-lux);
    display: flex;
    align-items: center;
    gap: 8px;
}

.pulse-status-indicator::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--gold-lux);
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 8px var(--gold-lux);
    animation: simple-pulse 2s infinite ease-in-out;
}

@keyframes simple-pulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
}

/* --- PRESTIGE METRICS BELT LAYOUT --- */
.prestige-metrics-belt { padding: 40px 6%; background: transparent; }
.metrics-asymmetric-flex { max-width: 1600px; margin: 0 auto; display: flex; gap: 30px; }

.metric-glass-tile {
    flex: 1;
    background: rgba(255,255,255,0.01);
    border: 1px solid rgba(255,255,255,0.03);
    padding: 40px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.metric-glass-tile.accent-border {
    border-color: rgba(200, 166, 107, 0.2);
    background: rgba(200, 166, 107, 0.01);
}

.tile-number { font-family: var(--font-serif-luxury); font-size: 3.5rem; font-weight: 300; color: var(--gold-lux); }
.tile-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-gray); }

/* --- EDITORIAL CREATIONS (SERVICES) MENUS --- */
.editorial-services-canvas { padding: 100px 6%; }
.canvas-header-block { max-width: 1600px; margin: 0 auto 80px auto; }
.meta-tag-line { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 5px; color: var(--gold-lux); display: block; margin-bottom: 15px; }
.canvas-main-title { font-family: var(--font-serif-luxury); font-size: calc(2.2rem + 1.8vw); font-weight: 300; }

.asymmetric-services-stream { max-width: 1600px; margin: 0 auto; display: flex; flex-direction: column; gap: 80px; }
.asymmetric-row { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.card-variant-left { flex-direction: row; }
.card-variant-right { flex-direction: row-reverse; }

.meta-data-frame { width: 38%; display: flex; flex-direction: column; }
.frame-index { font-family: var(--font-serif-luxury); font-size: 1.1rem; color: var(--text-dark); margin-bottom: 15px; }
.frame-title { font-family: var(--font-serif-luxury); font-size: calc(1.6rem + 1vw); font-weight: 300; color: var(--text-pure); margin-bottom: 15px; }
.frame-text { font-size: 0.95rem; font-weight: 200; line-height: 1.8; color: var(--text-gray); margin-bottom: 25px; }
.frame-price { font-family: var(--font-serif-luxury); font-size: 1.3rem; color: var(--gold-lux); }

.visual-data-frame { width: 52%; }
.image-zoom-container { width: 100%; height: 480px; overflow: hidden; position: relative; border: 1px solid rgba(255,255,255,0.02); }
.parallax-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--cubic-luxury); }
.image-zoom-container:hover .parallax-img { transform: scale(1.05); }

/* --- STUDIO INTERACTIVE GALLERY FILTER MATRIX --- */
.luxury-gallery-vault {
    padding: 100px 6%;
    background: #050507;
}

.gallery-header-editorial {
    max-width: 1600px;
    margin: 0 auto 60px auto;
    display: flex;
    flex-direction: column;
}

.gallery-header-editorial h3 {
    font-family: var(--font-serif-luxury);
    font-size: 3rem;
    font-weight: 300;
    margin-bottom: 30px;
}

.gallery-filter-cluster {
    display: flex;
    gap: 20px;
}

.filter-trigger {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.06);
    padding: 14px 30px;
    color: var(--text-gray);
    font-family: var(--font-sans-clean);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    cursor: pointer;
    border-radius: 30px;
    transition: var(--cubic-luxury);
}

.filter-trigger.active, .filter-trigger:hover {
    border-color: var(--gold-lux);
    color: var(--text-pure);
    background: rgba(200,166,107,0.03);
}

.gallery-asymmetric-grid {
    max-width: 1600px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
}

.gallery-card {
    background: var(--panel-backing);
    border: 1px solid rgba(255,255,255,0.02);
    padding: 20px;
    transition: transform 0.6s var(--cubic-luxury), opacity 0.4s ease;
}

.gallery-card.hidden-item {
    display: none !important;
    opacity: 0;
}

.card-media-wrapper {
    width: 100%;
    height: 380px;
    overflow: hidden;
    margin-bottom: 20px;
}

.card-media-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s var(--cubic-luxury);
}

.gallery-card:hover .card-media-wrapper img {
    transform: scale(1.05);
}

.card-editorial-footer {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    color: var(--text-gray);
}

.serial-tag {
    font-family: var(--font-serif-luxury);
    color: var(--gold-lux);
}

/* --- HORIZONTAL LOOKBOOK VIEWPORT TRACK --- */
.infinite-lookbook-ribbon { width: 100%; height: 220vh; background: #060608; position: relative; }
.ribbon-sticky-viewport { position: sticky; top: 0; width: 100vw; height: 100vh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; padding-left: 6%; }
.ribbon-text-header { margin-bottom: 40px; }
.ribbon-text-header span { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 4px; color: var(--gold-lux); }
.ribbon-text-header h2 { font-family: var(--font-serif-luxury); font-size: 3rem; font-weight: 300; margin-top: 10px; }

.ribbon-horizontal-track { display: flex; gap: 40px; width: max-content; will-change: transform; }
.ribbon-item { position: relative; flex-shrink: 0; overflow: hidden; }
.layout-tall { width: 360px; height: 460px; }
.layout-wide { width: 500px; height: 360px; margin-top: auto; }
.ribbon-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--cubic-luxury); }
.ribbon-caption { position: absolute; bottom: 20px; left: 20px; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 2px; background: rgba(3,3,3,0.75); padding: 10px 20px; backdrop-filter: blur(5px); }

/* --- PREMIUM ENDORSEMENTS MATRIX SLIDER --- */
.luxury-endorsements-slider {
    padding: 100px 6%;
    background: var(--canvas-dark);
}

.slider-header-center {
    text-align: center;
    margin-bottom: 60px;
}

.slider-header-center h3 {
    font-family: var(--font-serif-luxury);
    font-size: 3rem;
    font-weight: 300;
}

.swiper-viewport-container {
    max-width: 900px;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
    min-height: 320px;
}

.swiper-track-wrapper {
    display: flex;
    position: relative;
    width: 100%;
    height: 100%;
}

.swiper-slide-card {
    min-width: 100%;
    opacity: 0;
    transform: translateX(50px) scale(0.95);
    position: absolute;
    top: 0;
    left: 0;
    transition: opacity 0.6s ease, transform 0.6s var(--cubic-luxury);
    pointer-events: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.swiper-slide-card.dynamic-active {
    opacity: 1;
    transform: translateX(0) scale(1);
    position: relative;
    pointer-events: auto;
}

.quote-icon-mark {
    font-family: var(--font-serif-luxury);
    font-size: 5rem;
    line-height: 1;
    color: var(--gold-lux);
    opacity: 0.2;
}

.testimonial-statement {
    font-family: var(--font-serif-luxury);
    font-size: 1.6rem;
    line-height: 1.6;
    font-weight: 300;
    color: rgba(255,255,255,0.9);
    margin-bottom: 30px;
    max-width: 800px;
}

.patron-profile {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.patron-name {
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 1px;
}

.patron-status {
    font-size: 0.7rem;
    text-transform: uppercase;
    color: var(--gold-lux);
    letter-spacing: 2px;
}

.swiper-navigation-controls {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 40px;
}

.nav-control-arrow {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.08);
    color: var(--text-pure);
    width: 55px;
    height: 55px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--cubic-luxury);
}

.nav-control-arrow:hover {
    border-color: var(--gold-lux);
    color: var(--gold-lux);
}

/* --- ASYMMETRIC VAULT BOOKING ENGINE SANCTUARY --- */
.asymmetric-booking-universe { padding: 100px 6%; background: #040405; }
.universe-grid-inner { max-width: 1600px; margin: 0 auto; display: flex; justify-content: space-between; }
.universe-sidebar-content { width: 35%; }
.universe-title { font-family: var(--font-serif-luxury); font-size: 3.5rem; font-weight: 300; color: var(--gold-lux); margin-bottom: 25px; }
.universe-desc { font-size: 0.95rem; font-weight: 200; line-height: 1.8; color: var(--text-gray); margin-bottom: 40px; }

.custom-step-tracker { display: flex; flex-direction: column; gap: 25px; position: relative; padding-left: 20px; border-left: 1px solid rgba(255,255,255,0.03); }
.tracker-node { font-family: var(--font-serif-luxury); font-size: 1.2rem; color: var(--text-dark); display: flex; align-items: center; gap: 20px; position: relative; transition: color 0.5s var(--cubic-luxury); }
.tracker-node::before { content: ''; position: absolute; left: -22px; top: 50%; width: 3px; height: 0%; background: var(--gold-lux); transform: translateY(-50%); transition: height 0.5s var(--cubic-luxury); }
.tracker-node.structural-active { color: var(--gold-lux); }
.tracker-node.structural-active::before { height: 100%; }
.node-label { font-family: var(--font-sans-clean); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-dark); }
.tracker-node.structural-active .node-label { color: var(--text-gray); }

.universe-form-machine { width: 55%; background: var(--panel-backing); border: 1px solid rgba(200, 166, 107, 0.12); padding: 50px; position: relative; min-height: 480px; display: flex; flex-direction: column; }
.form-phase-panel { display: none; flex-direction: column; height: 100%; flex-grow: 1; }
.form-phase-panel.active-panel { display: flex; animation: custom-panel-slide 0.6s var(--cubic-luxury) forwards; }

@keyframes custom-panel-slide {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
}

.form-phase-panel h5 { font-family: var(--font-serif-luxury); font-size: 1.5rem; font-weight: 300; margin-bottom: 30px; }
.premium-radio-group { display: flex; flex-direction: column; gap: 15px; margin-bottom: 30px; }
.radio-row-wrapper { cursor: pointer; position: relative; }
.radio-row-wrapper input { position: absolute; opacity: 0; }
.radio-facade-box { display: flex; justify-content: space-between; align-items: center; padding: 20px 25px; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.04); transition: var(--cubic-luxury); }
.radio-row-wrapper input:checked + .radio-facade-box { border-color: var(--gold-lux); background: rgba(200, 166, 107, 0.03); }
.lbl-main { font-size: 0.9rem; font-weight: 300; }
.lbl-accent { font-size: 0.85rem; font-weight: 400; color: var(--gold-lux); }

.architectural-field { display: flex; flex-direction: column; gap: 12px; }
.architectural-field label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-gray); }
.architectural-field input { width: 100%; padding: 18px 25px; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.06); color: var(--text-pure); font-family: var(--font-sans-clean); font-size: 0.95rem; outline: none; transition: var(--cubic-luxury); }
.architectural-field input:focus { border-color: var(--gold-lux); background: rgba(255,255,255,0.03); }

.phase-control-trigger { width: 100%; padding: 20px; border: none; background: var(--gold-lux); color: var(--canvas-dark); font-family: var(--font-sans-clean); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 3px; cursor: pointer; transition: var(--cubic-luxury); margin-top: auto; }
.phase-control-trigger:hover { background: var(--gold-shimmer); }
.dual-triggers-layout { display: grid; grid-template-columns: 1fr 2fr; gap: 20px; margin-top: auto; }
.secondary-btn { background: transparent; border: 1px solid rgba(255,255,255,0.08); color: var(--text-pure); }

.wizard-success-card { display: none; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: var(--panel-backing); padding: 50px; flex-direction: column; align-items: center; justify-content: center; text-align: center; z-index: 5; }
.shield-crest-icon { font-size: 3rem; color: var(--gold-lux); margin-bottom: 20px; }
.wizard-success-card h4 { font-family: var(--font-serif-luxury); font-size: 2rem; margin-bottom: 20px; }
.wizard-success-card p { font-size: 0.9rem; color: var(--text-gray); line-height: 1.7; max-width: 400px; margin-bottom: 30px; }
.receipt-code-token { font-size: 1.3rem; letter-spacing: 5px; color: var(--gold-lux); border: 1px dashed rgba(200,166,107,0.4); padding: 14px 35px; background: rgba(200, 166, 107, 0.03); }

/* --- PHYSICAL GEOLOCATION SATELLITE IFRAME CANVAS --- */
.atelier-map-coordinates-canvas { width: 100%; background: var(--canvas-dark); }
.split-map-grid { display: flex; width: 100%; }
.map-text-panel { width: 38%; padding: 100px 6%; background: #070709; display: flex; flex-direction: column; justify-content: center; }
.panel-eyebrow { font-size: 0.7rem; color: var(--gold-lux); text-transform: uppercase; letter-spacing: 4px; margin-bottom: 20px; }
.map-text-panel h3 { font-family: var(--font-serif-luxury); font-size: 2.5rem; margin-bottom: 30px; }
.physical-address-lines { font-size: 1.05rem; font-weight: 200; line-height: 1.8; color: var(--text-gray); margin-bottom: 35px; }
.direct-phone-line { font-size: 0.95rem; color: rgba(255,255,255,0.8); margin-bottom: 45px; }
.editorial-navigation-link { display: inline-flex; align-items: center; gap: 15px; color: var(--gold-lux); text-decoration: none; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 3px; transition: var(--cubic-luxury); }
.editorial-navigation-link:hover { gap: 25px; }
.map-iframe-wrapper { width: 62%; height: 600px; }
.monochrome-filtered-map { width: 100%; height: 100%; border: none; filter: invert(92%) hue-rotate(180deg) grayscale(100%) contrast(115%); }

/* --- EDITORIAL FOOTER BASE --- */
.atelier-editorial-footer { background: #020202; padding: 100px 6% 40px 6%; border-top: 1px solid rgba(255,255,255,0.02); }
.footer-matrix-inner { max-width: 1600px; margin: 0 auto; display: flex; justify-content: space-between; margin-bottom: 60px; }
.footer-brand-summary h3 { font-family: var(--font-serif-luxury); font-size: 1.8rem; letter-spacing: 5px; margin-bottom: 20px; }
.footer-brand-summary p { max-width: 380px; font-size: 0.85rem; line-height: 1.8; color: var(--text-gray); font-weight: 200; }
.footer-operational-hours h6 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 3px; color: var(--gold-lux); margin-bottom: 15px; }
.footer-operational-hours span { font-size: 0.85rem; color: var(--text-gray); display: block; margin-bottom: 8px; }
.dark-marker { color: var(--text-dark) !important; font-style: italic; }
.footer-signature-bar { max-width: 1600px; margin: 0 auto; padding-top: 40px; border-top: 1px solid rgba(255,255,255,0.01); display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-dark); }

/* --- WHATSAPP FLOATING GLOW PLATFORM BUTTON --- */
.luxury-whatsapp-glass-trigger { position: fixed; bottom: 40px; right: 40px; width: 70px; height: 70px; z-index: 2000; display: flex; align-items: center; justify-content: center; }
.pulse-plasma-glow { position: absolute; width: 100%; height: 100%; border-radius: 50%; background: var(--gold-lux); opacity: 0.2; animation: plasma-swell 3.5s infinite ease-in-out; z-index: -1; }
@keyframes plasma-swell { 0%, 100% { transform: scale(1); opacity: 0.2; } 50% { transform: scale(1.4); opacity: 0; } }
.glass-shield-core-layer { width: 100%; height: 100%; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.06); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: var(--gold-lux); box-shadow: 0 25px 50px rgba(0,0,0,0.5); transition: all 0.5s var(--cubic-luxury); }
.luxury-whatsapp-glass-trigger:hover .glass-shield-core-layer { transform: scale(1.06) translateY(-5px); background: var(--gold-lux); color: var(--canvas-dark); }

/* --- SCROLL REVEALS CLASS --- */
.scroll-fade { opacity: 0; transform: translateY(50px); transition: opacity 1.2s var(--cubic-luxury), transform 1.2s var(--cubic-luxury); }
.scroll-fade.visible-frame { opacity: 1; transform: translateY(0); }

/* --- COMPLETE RESPONSIVE ENGINE MEDIA BREAKPOINTS --- */
@media (max-width: 1200px) {
    .hero-asymmetric-grid { flex-direction: column; align-items: flex-start; gap: 50px; }
    .hero-left-editorial, .hero-right-editorial { width: 100%; }
    .asymmetric-row, .asymmetric-row.card-variant-right { flex-direction: column; gap: 50px; }
    .meta-data-frame, .visual-data-frame { width: 100%; }
    .image-zoom-container { height: 450px; }
    .gallery-asymmetric-grid { grid-template-columns: repeat(2, 1fr); }
    .universe-grid-inner { flex-direction: column; gap: 70px; }
    .universe-sidebar-content, .universe-form-machine { width: 100%; }
    .split-map-grid { flex-direction: column; }
    .map-text-panel, .map-iframe-wrapper { width: 100%; }
}

@media (max-width: 768px) {
    .nav-links-cluster { display: none; }
    .metrics-asymmetric-flex { flex-direction: column; }
    .gallery-asymmetric-grid { grid-template-columns: 1fr; }
    .layout-tall { width: 280px; height: 380px; }
    .layout-wide { width: 360px; height: 280px; }
}