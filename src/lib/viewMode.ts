// Vue ordinateur / vue mobile, choisie dans l'app plutôt que via « Version
// pour ordinateur » de Chrome : Chrome mémorise ce réglage pour tout le
// domaine, donc pour toutes les apps hébergées en sous-domaines. Ici, le choix
// est dans le localStorage, propre à chaque sous-domaine.

export const VIEW_MODE_KEY = "view-mode";
// Largeur de mise en page de la vue ordinateur (la page est dézoomée pour tenir
// dans l'écran).
const DESKTOP_WIDTH = 1280;

// Exécuté avant l'affichage (début du <body>, l'en-tête est déjà lu) : en vue
// ordinateur, remplace le viewport « largeur de l'appareil » par une largeur
// d'écran d'ordinateur, sur chaque balise viewport (Next en ajoute une à la
// navigation, et le navigateur suit la dernière), et la rétablit si besoin.
export const VIEW_MODE_SCRIPT = `(function(){try{
if(localStorage.getItem(${JSON.stringify(VIEW_MODE_KEY)})!=="desktop")return;
var c="width=${DESKTOP_WIDTH}";document.documentElement.dataset.viewMode="desktop";
var f=function(){var ms=document.querySelectorAll('meta[name="viewport"]');
if(!ms.length){var m=document.createElement("meta");m.name="viewport";document.head.appendChild(m);ms=[m];}
for(var i=0;i<ms.length;i++)if(ms[i].getAttribute("content")!==c)ms[i].setAttribute("content",c);};
f();new MutationObserver(f).observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:["content"]});
}catch(e){}})();`;

export type ViewMode = "desktop" | "mobile";

export function currentViewMode(): ViewMode {
  return typeof document !== "undefined" && document.documentElement.dataset.viewMode === "desktop" ? "desktop" : "mobile";
}

// Bascule et recharge : le script ci-dessus applique le nouveau choix dès le
// chargement (un changement de viewport à chaud laisse parfois le zoom faux).
export function toggleViewMode() {
  try {
    if (currentViewMode() === "desktop") localStorage.removeItem(VIEW_MODE_KEY);
    else localStorage.setItem(VIEW_MODE_KEY, "desktop");
  } catch {
    return;
  }
  location.reload();
}
