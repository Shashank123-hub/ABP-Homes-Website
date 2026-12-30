/* ------------------------------------------------------------------
   BUSINESS DETAILS: edit the text between the quotes.
------------------------------------------------------------------- */
const WHATSAPP = "917840045372";   // country code + number, digits only
const RERA = "";                   // UP RERA agent number; the footer shows it once filled in

/* ---------------------- website code below ---------------------- */
{
const $ = id => document.getElementById(id);
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const openWa = text => {
  const a = document.createElement("a");
  a.href = waLink(text); a.target = "_blank"; a.rel = "noopener";
  document.body.append(a); a.click(); a.remove();
};

/* Every photo loads from the images folder. Where the online original can be
   reached, it is loaded in the background and swapped in for extra sharpness. */
addEventListener("load", () => document.querySelectorAll("img[data-hd]").forEach(img => {
  const hd = new Image();
  hd.onload = () => { img.src = hd.src; };
  hd.src = img.dataset.hd;
}));

$("year").textContent = new Date().getFullYear();
if (RERA) { $("rera").textContent = `UP RERA agent registration: ${RERA}`; $("rera").hidden = false; }

/* Mobile menu */
const menu = document.querySelector(".menu"), nav = $("nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.body.style.overflow = open ? "hidden" : "";
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* Reveal once, and underline the current section in the menu */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: .25 });
document.querySelectorAll("[data-in]").forEach(el => seen.observe(el));
const links = [...nav.querySelectorAll("a[href^='#']")];
const here = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50%" });
links.forEach(l => here.observe(document.querySelector(l.hash)));

/* Quick search */
$("quickSearch").addEventListener("submit", e => {
  e.preventDefault();
  openWa(`Hello ABP Homes & Associates, I am looking for: ${$("propertyType").value}\nPreferred location: ${$("preferredArea").value}`);
});

/* Projects: the first 12 show, the rest open on request; search covers all */
const rows = [...document.querySelectorAll(".row")];
let all = false;
const draw = () => {
  const words = $("find").value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  rows.forEach((r, i) => {
    const ok = words.length ? words.every(w => r.textContent.toLowerCase().includes(w)) : all || i < 12;
    r.hidden = !ok; shown += ok;
  });
  $("none").hidden = shown > 0;
  $("rows").hidden = !shown;
  $("all").hidden = all || words.length > 0;
};
document.querySelector(".find").hidden = false;
$("find").addEventListener("input", draw);
$("all").addEventListener("click", () => { all = true; draw(); rows[12].focus({ preventScroll: true }); });
draw();

/* Property and project links fill in the enquiry form */
document.querySelectorAll("[data-interest]").forEach(a => a.addEventListener("click", () => {
  $("location").value = a.dataset.interest;
  $("interest").value = a.classList.contains("row") ? "Project information" : "Buying a property";
}));

/* Enquiry form */
$("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const text = ["Hello ABP Homes & Associates, I have a property enquiry.", `Name: ${v("name")}`, `Mobile: ${v("phone")}`, `Interested in: ${v("interest")}`,
    v("location") && `Preferred location / project: ${v("location")}`, v("message") && `Message: ${v("message")}`].filter(Boolean).join("\n");
  openWa(text);
  $("formStatus").innerHTML = 'WhatsApp should now be open with your enquiry. If it is not, <a target="_blank" rel="noopener">open it here</a>.';
  $("formStatus").querySelector("a").href = waLink(text);
});
}
