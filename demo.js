(() => {
  const css = document.createElement("style");
  css.textContent = `.demo-note{position:fixed;right:12px;bottom:12px;z-index:30;padding:8px 12px;border-radius:10px;background:#29232fe8;color:white;font:12px Arial}.demo-note a{color:#e0caff;text-decoration:underline}.demo-viewer{position:fixed;inset:0;z-index:80;background:#17141b;color:white;display:flex;flex-direction:column}.demo-viewer header{display:flex;justify-content:space-between;align-items:center;padding:10px 18px;background:#241f2a;font:14px Arial}.demo-viewer button{background:#ffffff20;border:0;border-radius:6px;color:white;padding:9px 12px;margin-left:5px;font:16px Arial}.demo-viewer main{overflow:auto;display:flex;justify-content:safe center;align-items:flex-start;padding:16px}.demo-viewer img{display:block;max-width:none;height:auto}`;
  document.head.append(css);
  document.querySelectorAll('.s-cover, .s-file, .s-pharmacist-photo').forEach(element => element.addEventListener('click', event => {
    event.preventDefault();
    const pdf = element.classList.contains('s-file-pdf');
    const image = pdf ? '/pharmeasy-demo/documents/sharma-drug-licence.png' : element.querySelector('img')?.src;
    if (!image) return;
    let zoom = 1;
    const viewer = document.createElement('div');
    viewer.className = 'demo-viewer';
    viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');
    const heading = element.querySelector('.s-filename')?.textContent || element.querySelector('img')?.alt || 'Pharmacy photo';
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
    document.querySelector('.s-search input[name="q"]').value = q;
    for (const row of stock.rows) row.hidden = !row.textContent.toLowerCase().includes(q);
  }
})();
