(() => {
  const css = document.createElement("style");
  css.textContent = `.demo-note{position:fixed;right:12px;bottom:12px;z-index:30;padding:8px 12px;border-radius:10px;background:#29232fe8;color:white;font:12px Arial}.demo-note a{color:#e0caff;text-decoration:underline}.demo-viewer{position:fixed;inset:0;z-index:80;background:#17141b;color:white;display:flex;flex-direction:column}.demo-viewer header{display:flex;justify-content:space-between;align-items:center;padding:10px 18px;background:#241f2a;font:14px Arial}.demo-viewer button{background:#ffffff20;border:0;border-radius:6px;color:white;padding:9px 12px;margin-left:5px;font:16px Arial}.demo-viewer main{overflow:auto;display:flex;justify-content:safe center;align-items:flex-start;padding:16px}.demo-viewer img{display:block;max-width:none;height:auto}`;
  document.head.append(css);

  // Demo customization: pass URL params to preview a real client's site.
  // Supported params: name, locality, district, address, phone, whatsapp, licence,
  // holder, pharmacist, registration, logo, cover, photo, licenceImage, map,
  // slug (displayed domain label), theme, accent, hideNote=1.
  // Example: .../s/sharma-medical-lucknow/?name=Gupta+Medical&locality=Hazratganj&district=Lucknow
  const params = new URLSearchParams(location.search);
  const cfg = Object.assign({
    name: "", locality: "", district: "", address: "", phone: "", whatsapp: "",
    licence: "", holder: "", pharmacist: "", registration: "", logo: "",
    cover: "", photo: "", licenceImage: "", map: "", slug: "", theme: "", accent: "", hideNote: ""
  }, window.DEMO_SITE_CONFIG || {});
  for (const key of Object.keys(cfg)) {
    const value = params.get(key);
    if (value) cfg[key] = value;
  }
  const hasCustom = Object.keys(cfg).some(k => k !== "hideNote" && cfg[k]);

  const text = (selector, value) => { if (!value) return; document.querySelectorAll(selector).forEach(el => { el.textContent = value; }); };
  const attr = (selector, name, value) => { if (!value) return; document.querySelectorAll(selector).forEach(el => { el.setAttribute(name, value); }); };
  const href = (selector, value) => { if (!value) return; document.querySelectorAll(selector).forEach(el => { el.setAttribute("href", value); }); };
  const src = (selector, value) => { if (!value) return; document.querySelectorAll(selector).forEach(el => { el.setAttribute("src", value); }); };

  if (hasCustom) {
    const locationLine = [cfg.locality, cfg.district].filter(Boolean).join(", ");
    const fullName = cfg.name;

    if (fullName) {
      document.title = fullName + " — Pharmeasy";
      // overview h1 only when it's the shop name (not a subpage title)
      const h1 = document.querySelector(".s-titlebar h1");
      const isSubpage = /Medicine stock|Contact the pharmacy|Licence|Hospital price|दवा स्टॉक|फार्मेसी से संपर्क|लाइसेंस|Hospital/i.test(h1?.textContent || "");
      if (h1 && !isSubpage) h1.textContent = fullName;
      // subpage eyebrow shows shop name (keep icon svg)
      if (isSubpage) {
        document.querySelectorAll(".s-titlebar .s-eyebrow").forEach(el => {
          [...el.childNodes].forEach(n => { if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) n.textContent = fullName; });
        });
      }
      // cover alt/caption alt references
      document.querySelectorAll(".s-cover img").forEach(img => { img.alt = (img.alt || "").replace(/Storefront of .+$/, "Storefront of " + fullName) || ("Storefront of " + fullName); });
      // QR/domain label
      if (cfg.slug) text(".s-qrrow strong", cfg.slug + ".pharmeasy.com");
      else text(".s-qrrow strong", fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".pharmeasy.com");
      // legal summary / details card labels keep structure; replace name-specific details below
      // meta description
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", fullName + " on Pharmeasy — verified pharmacy details, licence and medicine stock.");
    }

    if (locationLine) {
      document.querySelectorAll(".s-cover figcaption").forEach(fig => {
        // keep svg icon, replace trailing text
        const svg = fig.querySelector("svg");
        fig.textContent = "";
        if (svg) fig.append(svg);
        fig.append(document.createTextNode(locationLine));
      });
      // address line in overview details
      document.querySelectorAll(".s-facts div").forEach(div => {
        const dt = div.querySelector("dt")?.textContent?.trim().toLowerCase() || "";
        if ((dt === "registered address" || dt === "पंजीकृत पता") && cfg.address) div.querySelector("dd").textContent = cfg.address;
      });
      // contact page address paragraph
      document.querySelectorAll(".s-card > p").forEach(p => {
        if (cfg.address && /,\s*Uttar Pradesh|Lucknow|Pradesh/i.test(p.textContent || "") && p.closest(".s-columns")) p.textContent = cfg.address;
      });
      // legal summary address
      document.querySelectorAll(".s-summary p").forEach(p => {
        if (cfg.address && /Registered address|पंजीकृत पता/.test(p.textContent || "")) {
          const strong = p.querySelector("strong");
          p.textContent = "";
          if (strong) { p.append(strong, document.createTextNode(" " + cfg.address)); }
        }
      });
    }

    if (cfg.address) {
      document.querySelectorAll(".s-facts div").forEach(div => {
        const dt = div.querySelector("dt")?.textContent?.trim().toLowerCase() || "";
        if (dt === "registered address" || dt === "पंजीकृत पता") div.querySelector("dd").textContent = cfg.address;
      });
      document.querySelectorAll(".s-card > p").forEach(p => {
        if (/,\s*Uttar Pradesh|Lucknow|Pradesh/i.test(p.textContent || "") && p.closest(".s-columns")) p.textContent = cfg.address;
      });
      document.querySelectorAll(".s-summary p").forEach(p => {
        if (/Registered address|पंजीकृत पता/.test(p.textContent || "")) {
          const strong = p.querySelector("strong");
          p.textContent = "";
          if (strong) p.append(strong, document.createTextNode(" " + cfg.address));
        }
      });
    }

    const setFact = (labelMatch, value) => {
      if (!value) return;
      document.querySelectorAll(".s-facts div").forEach(div => {
        const dt = div.querySelector("dt")?.textContent?.trim().toLowerCase() || "";
        if (labelMatch.test(dt)) div.querySelector("dd").textContent = value;
      });
      document.querySelectorAll(".s-summary p").forEach(p => {
        const strong = p.querySelector("strong")?.textContent || "";
        if (labelMatch.test(strong.toLowerCase())) {
          const s = p.querySelector("strong");
          p.textContent = "";
          if (s) p.append(s, document.createTextNode(" " + value));
        }
      });
    };
    setFact(/drug licence|दवा लाइसेंस/, cfg.licence);
    setFact(/licence holder|लाइसेंस धारक/, cfg.holder);

    if (cfg.phone) {
      const tel = "tel:" + cfg.phone.replace(/[^\d+]/g, "");
      href('a[href^="tel:"]', tel);
      document.querySelectorAll(".s-phone").forEach(el => { el.textContent = cfg.phone; });
      href('.s-actions a.s-pill-primary[href^="tel:"]', tel);
      // directions/map links that embed the address
      if (!cfg.map) {
        const q = encodeURIComponent((cfg.name || "Pharmacy") + " " + (cfg.address || locationLine || ""));
        href('a[href*="google.com/maps"]', "https://www.google.com/maps/search/?api=1&query=" + q);
      }
    }
    if (cfg.whatsapp) {
      const wa = "https://wa.me/" + cfg.whatsapp.replace(/[^\d]/g, "");
      href('a[href*="wa.me"]', wa);
    }
    if (cfg.map) href('a[href*="google.com/maps"]', cfg.map);
    if (cfg.pharmacist) {
      text(".s-person strong", cfg.pharmacist);
      attr(".s-person img", "alt", cfg.pharmacist);
      document.querySelectorAll(".s-pharmacist-photo span strong").forEach(el => { el.textContent = cfg.pharmacist; });
    }
    if (cfg.registration) {
      text("#registration", cfg.registration);
      document.querySelectorAll(".s-person span").forEach(el => { if (el.id === "registration" || /UPPC|reg/i.test(el.textContent||"")) el.textContent = cfg.registration; });
    }
    if (cfg.logo) {
      src(".s-mark", cfg.logo);
      src('img[alt=""][src*="icon.svg"]', cfg.logo);
    }
    if (cfg.cover) {
      src(".s-cover img", cfg.cover);
      attr(".s-cover img", "fetchpriority", "high");
    }
    if (cfg.photo) {
      src(".s-pharmacist-photo img", cfg.photo);
      src(".s-person img", cfg.photo);
    }
    if (cfg.licenceImage) {
      document.querySelectorAll(".s-file-image img").forEach(img => { img.src = cfg.licenceImage; });
      document.querySelectorAll(".s-file-image").forEach(a => { a.href = cfg.licenceImage; });
      document.querySelectorAll(".s-file-pdf").forEach(a => { a.href = cfg.licenceImage; a.classList.remove("s-file-pdf"); a.classList.add("s-file-image"); const name = a.querySelector('.s-filename'); if (name && /PDF/i.test(name.textContent||"")) name.textContent = "Drug licence"; });
    }
    if (cfg.theme) {
      const root = document.querySelector(".s-root");
      if (root) root.className = root.className.replace(/theme-\S+/, "theme-" + cfg.theme);
    }
    if (cfg.accent) {
      const root = document.querySelector(".s-root");
      if (root) root.style.setProperty("--s-accent", cfg.accent);
    }
  }

  if (hasCustom) {
    // Preserve demo params across internal links so the customized preview sticks.
    const keep = new URLSearchParams();
    for (const key of Object.keys(cfg)) {
      if (key === "hideNote") continue;
      const v = params.get(key);
      if (v) keep.set(key, v);
    }
    if ([...keep.keys()].length) {
      document.querySelectorAll('a[href]').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (!href.startsWith('/pharmeasy-demo/s/')) return;
        const url = new URL(href, location.origin);
        for (const [k, v] of keep.entries()) if (!url.searchParams.has(k)) url.searchParams.set(k, v);
        a.setAttribute('href', url.pathname + url.search + url.hash);
      });
    }
  }

  if (cfg.hideNote === "1" || params.get("hideNote") === "1") {
    const note = document.querySelector(".demo-note");
    if (note) note.remove();
  }

  document.querySelectorAll('.s-cover, .s-file, .s-pharmacist-photo').forEach(element => element.addEventListener('click', event => {
    event.preventDefault();
    const pdf = element.classList.contains('s-file-pdf');
    const image = pdf ? (cfg.licenceImage || '/pharmeasy-demo/documents/sharma-drug-licence.png') : element.querySelector('img')?.src;
    if (!image) return;
    let zoom = 1;
    const viewer = document.createElement('div');
    viewer.className = 'demo-viewer';
    viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');
    const heading = element.querySelector('.s-filename')?.textContent || element.querySelector('img')?.alt || (cfg.name || 'Pharmacy photo');
    viewer.innerHTML = `<header><span></span><div><button type="button" aria-label="Zoom out">−</button><button type="button" aria-label="Zoom in">+</button><button type="button" aria-label="Close viewer">×</button></div></header><main><img alt=""></main>`;
    viewer.querySelector('header span').textContent = heading;
    const large = viewer.querySelector('img');large.src = image;large.alt = heading;
    const apply = () => { large.style.width = `${zoom*100}%`; };
    const buttons = viewer.querySelectorAll('button');
    buttons[0].onclick = () => { zoom=Math.max(1,zoom-.25);apply(); };
    buttons[1].onclick = () => { zoom=Math.min(5,zoom+.25);apply(); };
    const close=()=>{viewer.remove();document.removeEventListener('keydown',key);};buttons[2].onclick=close;
    const key=e=>{if(e.key==='Escape')close();};document.addEventListener('keydown',key);
    let distance=0, initial=1;
    viewer.querySelector('main').addEventListener('touchstart',e=>{if(e.touches.length===2){distance=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);initial=zoom;}});
    viewer.querySelector('main').addEventListener('touchmove',e=>{if(e.touches.length===2&&distance){zoom=Math.max(1,Math.min(5,initial*Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)/distance));apply();}});
    document.body.append(viewer);apply();buttons[2].focus();
  }));
  const stock = document.querySelector('.s-tablewrap tbody');
  if (stock) {
    const q = new URLSearchParams(location.search).get('q')?.toLowerCase() || '';
    const input = document.querySelector('.s-search input[name="q"]');
    if (input) input.value = q;
    for (const row of stock.rows) row.hidden = q && !row.textContent.toLowerCase().includes(q);
  }
})();
