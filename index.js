document.addEventListener("DOMContentLoaded", function () {

    //  ADMIN SESSION 
    const isAdmin = sessionStorage.getItem("adminLoggedIn") === "true";

    const adminBar = document.getElementById("admin-bar");
    if (isAdmin && adminBar) adminBar.style.display = "flex";

    const navAuthBtn = document.getElementById("nav-auth-btn");
    if (isAdmin && navAuthBtn) {
        navAuthBtn.innerHTML = `<i class="fa-solid fa-right-from-bracket"></i> Logout`;
        navAuthBtn.classList.remove("nav-login-btn");
        navAuthBtn.classList.add("nav-logout-btn");
        navAuthBtn.href = "#";
        navAuthBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.removeItem("adminLoggedIn");
            sessionStorage.removeItem("adminUser");
            window.location.reload();
        });
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            sessionStorage.removeItem("adminLoggedIn");
            sessionStorage.removeItem("adminUser");
            window.location.reload();
        });
    }

    //  IMAGE SLIDER 
    const slides = document.querySelectorAll(".slide");
    let index = 0;

    function showSlide(i) {
        slides.forEach(s => s.classList.remove("active"));
        slides[i].classList.add("active");
    }

    setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, 7000);

    document.querySelector(".next").addEventListener("click", () => {
        index = (index + 1) % slides.length;
        showSlide(index);
    });
    document.querySelector(".prev").addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    });

    // NOTICE BOARD 
    const DEFAULT_NOTICES = [
        { id: 1, title: "Admission Open 2026 — BCA / MCA / PhD", date: "📅 Last Date: Coming Soon" },
        { id: 2, title: "Workshop on Artificial Intelligence",     date: "📅 10 Apr 2026" },
        { id: 3, title: "Exam Form Last Date — All Courses",       date: "📅 15 Apr 2026" },
        { id: 4, title: "Campus Placement Drive 2026",             date: "📅 Ongoing" },
        { id: 5, title: "Seminar on Cybersecurity & Data Privacy", date: "📅 20 Feb 2026" },
    ];

    function getNotices() {
        const stored = localStorage.getItem("dept_notices");
        if (stored) return JSON.parse(stored);
        localStorage.setItem("dept_notices", JSON.stringify(DEFAULT_NOTICES));
        return DEFAULT_NOTICES;
    }

    function saveNotices(notices) {
        localStorage.setItem("dept_notices", JSON.stringify(notices));
    }

    function renderNotices() {
        const notices = getNotices();
        const list = document.getElementById("noticeList");
        if (!list) return;

        list.innerHTML = "";
        notices.forEach(notice => {
            const item = document.createElement("div");
            item.className = "notice-item";
            item.innerHTML = `
                <div class="notice-text">
                    <p>${notice.title}</p>
                    <span>${notice.date}</span>
                </div>
                ${isAdmin ? `<button class="notice-edit-btn" data-id="${notice.id}" title="Edit">
                    <i class="fa-solid fa-pencil"></i>
                </button>` : ""}
            `;
            list.appendChild(item);
        });

        if (isAdmin) {
            list.querySelectorAll(".notice-edit-btn").forEach(btn => {
                btn.addEventListener("click", () => openEditModal(parseInt(btn.dataset.id)));
            });
        }

        startScroll();
    }

    const addNoticeBtn = document.getElementById("addNoticeBtn");
    if (isAdmin && addNoticeBtn) {
        addNoticeBtn.style.display = "flex";
        addNoticeBtn.addEventListener("click", openAddModal);
    }

    //  NOTICE MODAL 
    const modal      = document.getElementById("noticeModal");
    const modalClose = document.getElementById("noticeModalClose");
    const inputTitle = document.getElementById("noticeInputTitle");
    const inputDate  = document.getElementById("noticeInputDate");
    const saveBtn    = document.getElementById("noticeSaveBtn");
    const deleteBtn  = document.getElementById("noticeDeleteBtn");
    let editingId = null;

    function openAddModal() {
        editingId = null;
        document.getElementById("noticeModalTitle").textContent = "Add Notice";
        inputTitle.value = "";
        inputDate.value = "";
        deleteBtn.style.display = "none";
        modal.style.display = "flex";
        inputTitle.focus();
    }

    function openEditModal(id) {
        editingId = id;
        const n = getNotices().find(n => n.id === id);
        if (!n) return;
        document.getElementById("noticeModalTitle").textContent = "Edit Notice";
        inputTitle.value = n.title;
        inputDate.value  = n.date;
        deleteBtn.style.display = "flex";
        modal.style.display = "flex";
        inputTitle.focus();
    }

    function closeModal() {
        modal.style.display = "none";
        editingId = null;
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

    if (saveBtn) {
        saveBtn.addEventListener("click", () => {
            const title = inputTitle.value.trim();
            const date  = inputDate.value.trim();
            if (!title) { inputTitle.focus(); return; }

            let notices = getNotices();
            if (editingId === null) {
                notices.unshift({ id: Date.now(), title, date: date || "📅 TBD" });
            } else {
                notices = notices.map(n =>
                    n.id === editingId ? { ...n, title, date: date || n.date } : n
                );
            }
            saveNotices(notices);
            renderNotices();
            closeModal();
        });
    }

    if (deleteBtn) {
        deleteBtn.addEventListener("click", () => {
            if (editingId === null) return;
            saveNotices(getNotices().filter(n => n.id !== editingId));
            renderNotices();
            closeModal();
        });
    }
    //  AUTO SCROLL 
    const noticeBox = document.querySelector(".notice-content");
    let scrollInterval;

      function startScroll() {
        clearInterval(scrollInterval);
        if (!noticeBox) return;
        scrollInterval = setInterval(() => {
            if (noticeBox.scrollTop + noticeBox.clientHeight >= noticeBox.scrollHeight) {
                noticeBox.scrollTop = 0;
            } else {
                noticeBox.scrollTop += 1;
            }
        }, 40);
    }

    if (noticeBox) {
        noticeBox.addEventListener("mouseenter", () => clearInterval(scrollInterval));
        noticeBox.addEventListener("mouseleave", startScroll);
    }

    renderNotices();  // initial render

    //  VIEW MORE 
    const viewBtn = document.getElementById("viewMoreBtn");
    if (viewBtn) {
        viewBtn.addEventListener("click", () => {
            window.location.href = "Events/Events.html";
        });
    }



});


