function change_navbar(){

const metal = document.getElementById("navbar-metal");
const digital = document.getElementById("navbar-digital");
const toggle = document.getElementById("navbar-toggle");

const hide = el => el.style.setProperty("display", "none");
const show = el => el.style.setProperty("display", "flex");

var style = document.getElementById("navbar-style");


hide(digital);

toggle.addEventListener('change', function() {
  if (this.checked) {
    hide(metal);
    show(digital);
    style.setAttribute("href","navbar_digital.css")
  } else {
    hide(digital);
    show(metal);
    style.setAttribute("href","navbar_metal.css")
  }
});
}
