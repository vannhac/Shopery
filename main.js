// select element
const form = document.querySelector("#search");
form.addEventListener("submit", (e) => {
  e.preventDefault();
});
// Tạo Menu Mobile
const listPC = document.querySelector(".js-nav__list");
const listMobile = document.querySelector(".list--mobile");
const iconNav = document.querySelector(".icon__nav");
// check box
const checkbox = document.querySelector("#menu--check");
listMobile.innerHTML = listPC.innerHTML;
const nav = document.querySelectorAll(".nav__link");
