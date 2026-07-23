// Sample data for standalone/preview mode.
// In production, data comes dynamically from bridge.toolResult.
const SAMPLE_DATA = [
  {
    name: 'Nike Air Max Joga Bonito R9',
    description: "Air Max-infused rendering of the classic Mercurial R9 that pays homage to the 2006 'Joga Bonito' era.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/12b5c34c-d8d4-46bd-aee3-ab672cff528a/NIKE+AIR+MAX+JOGA+BONITO+R9.png',
    price: '$250',
    category: "Men's Shoes",
  },
  {
    name: 'Nike Vaporfly 4 "Keely Hodgkinson"',
    description: "Women's road racing shoes built for speed on race day.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a408038a-171f-4759-9dcd-e835c3a8562e/W+ZOOMX+VAPORFLY+NEXT%25+4++KH.png',
    price: '$370',
    category: "Women's Road Racing Shoes",
  },
  {
    name: 'Nike Pegasus 42 "Keely Hodgkinson"',
    description: "Women's road running shoes offering everyday cushioning and responsiveness.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/b0d21df0-fa0b-443f-9ad9-52d9dc2b726d/W+AIR+ZOOM+PEGASUS+42+KH.png',
    price: '$240',
    category: "Women's Road Running Shoes",
  },
  {
    name: 'Nike Vomero Plus "Keely Hodgkinson"',
    description: "Women's road running shoes with maximum plush cushioning.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/3129af19-38ee-44ee-bc7f-5bb1c344a97c/W+NIKE+VOMERO+PLUS+KH.png',
    price: '$270',
    category: "Women's Road Running Shoes",
  },
  {
    name: 'Nike Stride Aero-FIT Running Top',
    description: "Men's Aero-FIT short-sleeve running top engineered for cooling airflow.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/175051ac-6c52-4b42-b7a1-73c63199e2c0/M+NK+AF+STRIDE+SS+TOP.png',
    price: '$110',
    category: "Men's Running Top",
  },
  {
    name: 'ACG Radical AirFlow NXT',
    description: "Men's Dri-FIT long-sleeve trail-running top made with recycled materials.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f3c5aecd-8c65-4f19-b59d-12254b7c6c94/M+ACG+DF+RA+NXT+LS.png',
    price: '$200',
    category: "Men's Trail-Running Top",
  },
  {
    name: 'ACG Zegama Hike',
    description: "Men's hiking shoes built for rugged trail terrain.",
    image_url: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/d32ab8bd-6c08-4d84-96e7-b492ec7db65e/NIKE+ACG+ZEGAMA+HIKE.png',
    price: '$260',
    category: "Men's Hiking Shoes",
  },
];

// Brand palette from BuildWidgetRequest (empty for this action → dark fallback used).
const PALETTE = [];
function getThemedCardBg(palette) {
  if (!palette || !palette[0]) return null;
  let hex = palette[0].replace('#', '');
  if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  if (hex.length !== 6) return null;
  let [r, g, b] = [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
  const lum = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  const relLum = (rr, gg, bb) => 0.2126 * lum(rr) + 0.7152 * lum(gg) + 0.0722 * lum(bb);
  if (relLum(r, g, b) <= 0.12) return { bg: `#${hex}`, fg: '#ffffff' };
  let lo = 0, hi = 1;
  for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (relLum(Math.round(r * m), Math.round(g * m), Math.round(b * m)) > 0.12) hi = m; else lo = m; }
  const dr = Math.round(r * lo), dg = Math.round(g * lo), db = Math.round(b * lo);
  return { bg: `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`, fg: '#ffffff' };
}
const theme = getThemedCardBg(PALETTE);

const CARD_COLORS = ['#378ef0', '#9256d9', '#0fb5ae', '#e68619', '#d83790', '#2dca72', '#4046ca', '#72b340'];

export default async function decorate(block, bridge) {
  let items;

  if (bridge) {
    bridge.applyHostStyles();
    const isPreview = bridge.hostContext?.preview === true;
    if (isPreview) {
      items = SAMPLE_DATA;
    } else {
      const _result = await bridge.toolResult;
      const structuredContent = _result?.structuredContent || _result;
      // structuredContent.products — bare array outputSchema; key derived from actionName "search_products"
      items = structuredContent?.products || [];
    }
  } else {
    items = SAMPLE_DATA;
  }

  block.textContent = '';
  renderItems(block, items, bridge);

  if (bridge) {
    bridge.reportSize(block.offsetWidth, block.offsetHeight);
    let resizeTimer;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => bridge.reportSize(block.offsetWidth, block.offsetHeight), 150);
    });
    ro.observe(block);
  }
}

function renderItems(block, items, bridge) {
  const list = (items || []).filter((it) => !it.is_deal).slice(0, 10);

  const wrapper = document.createElement('div');
  wrapper.className = 'search-products-wrapper';

  const track = document.createElement('div');
  track.className = 'search-products-track';

  list.forEach((item, i) => {
    const card = document.createElement('article');
    card.className = 'search-products-card';

    const imageBox = document.createElement('div');
    imageBox.className = 'search-products-image';
    const fallbackColor = CARD_COLORS[i % CARD_COLORS.length];
    const colorDiv = () => {
      const d = document.createElement('div');
      d.style.cssText = `width:100%;height:100%;background-color:${fallbackColor};`;
      return d;
    };
    if (item.image_url) {
      const img = document.createElement('img');
      img.src = item.image_url;
      img.alt = item.name || '';
      img.loading = 'lazy';
      img.onerror = () => { if (img.parentNode) img.parentNode.replaceChild(colorDiv(), img); };
      imageBox.appendChild(img);
    } else {
      imageBox.appendChild(colorDiv());
    }
    card.appendChild(imageBox);

    const info = document.createElement('div');
    info.className = 'search-products-info';
    info.style.cssText = `background:${theme?.bg ?? '#1a1a1a'};color:${theme?.fg ?? '#fff'};`;

    const title = document.createElement('h3');
    title.className = 'search-products-name';
    title.textContent = item.name || '';
    info.appendChild(title);

    if (item.category) {
      const cat = document.createElement('p');
      cat.className = 'search-products-category';
      cat.textContent = item.category;
      info.appendChild(cat);
    }

    const price = document.createElement('span');
    price.className = 'search-products-price';
    price.textContent = item.price || '';
    info.appendChild(price);

    const btn = document.createElement('button');
    btn.className = 'search-products-cta';
    btn.type = 'button';
    btn.textContent = 'View Details';
    if (bridge) {
      btn.addEventListener('click', () => {
        if (item.source_url) bridge.openLink(item.source_url);
        else bridge.sendMessage(`Tell me more about ${item.name}`);
      });
    }
    info.appendChild(btn);

    card.appendChild(info);
    track.appendChild(card);
  });

  wrapper.appendChild(track);

  const fade = document.createElement('div');
  fade.className = 'search-products-fade';
  fade.style.background = `linear-gradient(to right,transparent,${theme?.bg ?? '#1a1a1a'}cc)`;
  wrapper.appendChild(fade);

  const mkArrow = (dir) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `search-products-arrow search-products-arrow--${dir}`;
    b.setAttribute('aria-label', dir === 'left' ? 'Scroll left' : 'Scroll right');
    b.textContent = dir === 'left' ? '◀' : '▶';
    return b;
  };
  const leftArrow = mkArrow('left');
  const rightArrow = mkArrow('right');

  const cardWidth = 236; // 220 card + 16 gap
  const scrollBy = (delta) => track.scrollBy({ left: delta, behavior: 'smooth' });
  leftArrow.addEventListener('click', () => scrollBy(-cardWidth));
  rightArrow.addEventListener('click', () => scrollBy(cardWidth));
  [leftArrow, rightArrow].forEach((arrow) => {
    arrow.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); arrow.click(); }
    });
  });

  const updateArrows = () => {
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    leftArrow.style.display = atStart ? 'none' : 'flex';
    rightArrow.style.display = atEnd ? 'none' : 'flex';
    fade.style.display = atEnd ? 'none' : 'block';
  };
  track.addEventListener('scroll', updateArrows);

  wrapper.appendChild(leftArrow);
  wrapper.appendChild(rightArrow);

  block.appendChild(wrapper);
  requestAnimationFrame(updateArrows);
}
