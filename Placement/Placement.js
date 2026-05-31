const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".nav-menu a");

links.forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});


function openTab(event, tabId) {
  let contents = document.querySelectorAll(".tab-content");
  let tabs = document.querySelectorAll(".tab");

  contents.forEach(content => content.classList.remove("active"));

  tabs.forEach(tab => tab.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  event.currentTarget.classList.add("active");
}