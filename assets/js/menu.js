// Mobile menu
//
// Overrides themes/hello-friend-ng/assets/js/menu.js (same path in
// assets/ wins in resources.Get). Only change: keep the trigger
// button's aria-expanded in sync with the menu's visibility, matching
// the <button aria-controls="site-menu"> in layouts/partials/header.html.

const menuTrigger = document.querySelector(".menu-trigger");
const menu = document.querySelector(".menu");
const mobileQuery = getComputedStyle(document.body).getPropertyValue(
  "--phoneWidth"
);
const isMobile = () => window.matchMedia(mobileQuery).matches;
const syncMenuState = () => {
  if (menuTrigger && menu) {
    menuTrigger.setAttribute(
      "aria-expanded",
      String(!menu.classList.contains("hidden"))
    );
  }
};
const isMobileMenu = () => {
  menuTrigger && menuTrigger.classList.toggle("hidden", !isMobile());
  menu && menu.classList.toggle("hidden", isMobile());
  syncMenuState();
};

isMobileMenu();

menuTrigger &&
  menuTrigger.addEventListener("click", () => {
    menu && menu.classList.toggle("hidden");
    syncMenuState();
  });

window.addEventListener("resize", isMobileMenu);

const language = document.getElementsByTagName('html')[0].lang;
const logo = document.querySelector(".logo__pathname");
if(logo){
  window.onload = () => {
    let path = window.location.pathname.substring(1);
    path = path.replace(language+'/','')
    logo.textContent += path.substring(0,path.indexOf('/'));
  };
}
