const toggle = document.getElementById("toggle");
const header = document.querySelector(".header");
const footer = document.querySelector(".footer");
const content = document.querySelector(".content");
const sidebar = document.querySelector(".sidebar");
const sidebarItems = document.querySelectorAll(".sidebar-menu li a");

toggle.addEventListener("change", function () {
  if (this.checked) {
    header.style.backgroundColor = "#333";
    footer.style.backgroundColor = "#333";
    content.style.backgroundColor = "rgb(26, 26, 26)";
    content.style.color = "white";
    sidebar.style.backgroundColor = "grey";
    sidebarItems.forEach((item) => (item.style.color = "white"));
  } else {
    header.style.backgroundColor = "#4caf50";
    footer.style.backgroundColor = "#4caf50";
    content.style.backgroundColor = "white";
    content.style.color = "black";
    sidebar.style.backgroundColor = "lightgrey";
    sidebarItems.forEach((item) => (item.style.color = "black"));
  }
});
