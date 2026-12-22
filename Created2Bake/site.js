// Builds the pages from content.js. You shouldn't need to edit this.
const $ = (id) => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

document.querySelectorAll("[data-text]").forEach(e => e.textContent = SHOP[e.dataset.text]);
document.querySelectorAll("[data-order]").forEach(a => a.href = SHOP.orderLink);
document.title = document.title.replace("Shop", SHOP.name);

function card(p) {
  const c = el("article"), frame = el("div", "", "photo"), img = el("img");
  frame.append(el("span", p.name));           // shown until a photo is added
  img.alt = p.name;
  img.onerror = () => img.remove();
  img.src = "images/" + p.photo;
  frame.append(img);
  const row = el("div", "", "row");
  row.append(el("h3", p.name), el("strong", SHOP.currency + p.price));
  c.append(frame, row, el("p", p.description));
  return c;
}
function grid(items) { const g = el("div", "", "grid"); g.append(...items.map(card)); return g; }

if ($("featured")) $("featured").append(grid(PRODUCTS.filter(p => p.featured)));
if ($("menu")) [...new Set(PRODUCTS.map(p => p.category))].forEach(cat =>
  $("menu").append(el("h2", cat), grid(PRODUCTS.filter(p => p.category === cat))));
$("phone").textContent = SHOP.phone;
$("phone").href = "tel:" + SHOP.phone.replace(/[^\d+]/g, "");
