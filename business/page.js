/* Business page.
   Has its own script because /script.js expects the main page's form and modal and would throw here. */

const TITLE = {
  en: 'Wholesale & Processing for Businesses — Two Fulanis',
  fr: 'Vente en gros et transformation pour les professionnels — Two Fulanis'
};

function setLang(lang){
  document.documentElement.lang = lang;
  document.title = TITLE[lang];
  try{ sessionStorage.setItem('lang', lang); }catch(e){}

  document.querySelectorAll('[data-en]').forEach(el=>{
    const txt = el.getAttribute('data-'+lang);
    if(txt!==null) el.innerHTML = txt;
  });

  /* Images keep their English alt as the default; French is applied when chosen. */
  document.querySelectorAll('img[data-alt-fr]').forEach(img=>{
    if(!img.dataset.altEn) img.dataset.altEn = img.alt;
    img.alt = lang==='fr' ? img.dataset.altFr : img.dataset.altEn;
  });

  ['en','fr'].forEach(l=>{
    const b = document.getElementById('btn-'+l);
    b.classList.toggle('active', lang===l);
    b.setAttribute('aria-pressed', lang===l);
  });
}

document.getElementById('btn-en').addEventListener('click', ()=>setLang('en'));
document.getElementById('btn-fr').addEventListener('click', ()=>setLang('fr'));

/* ?lang=fr for shared links; otherwise keep the language chosen on the previous page of this visit */
let startLang = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
if(startLang!=='fr' && startLang!=='en'){ try{ startLang = sessionStorage.getItem('lang'); }catch(e){} }
setLang(startLang === 'fr' ? 'fr' : 'en');

/* ===== NAV SHADOW ON SCROLL ===== */
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
}, {passive:true});

/* Back/forward cache restores the page without re-running this script, so re-apply the current language */
addEventListener('pageshow', e=>{
  if(!e.persisted) return;
  let l; try{ l = sessionStorage.getItem('lang'); }catch(err){}
  if((l==='fr' || l==='en') && l!==document.documentElement.lang) setLang(l);
});
