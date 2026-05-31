function showTab(tabId, element) {

    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");

    element.classList.add("active");
}


function showPG(id, element) {

    document.querySelectorAll(".pg-content").forEach(div => {
        div.classList.remove("active");
    });

    document.querySelectorAll(".sub-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    element.classList.add("active");
}


const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".nav-menu a");

links.forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});