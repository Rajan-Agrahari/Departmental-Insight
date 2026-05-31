/*
 * Events.js — Supabase Integration
 * Replace localStorage with Supabase for persistent cloud storage.
 *
 * SETUP INSTRUCTIONS (one-time):
 * ─────────────────────────────────────────────────────────────────
 * Run the following SQL in your Supabase dashboard → SQL Editor:
 *
 *   CREATE TABLE events (
 *     id         BIGSERIAL PRIMARY KEY,
 *     title      TEXT        NOT NULL,
 *     tag        TEXT        NOT NULL DEFAULT 'event',
 *     status     TEXT        NOT NULL DEFAULT 'upcoming',
 *     day        TEXT        NOT NULL DEFAULT '??',
 *     month      TEXT        NOT NULL DEFAULT '???',
 *     year       TEXT        NOT NULL DEFAULT '????',
 *     description TEXT       NOT NULL DEFAULT '',
 *     time       TEXT        NOT NULL DEFAULT 'TBD',
 *     location   TEXT        NOT NULL DEFAULT 'CS Department',
 *     created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
 *   );
 *
 *   -- Allow public read access (anyone can view events)
 *   ALTER TABLE events ENABLE ROW LEVEL SECURITY;
 *
 *   CREATE POLICY "Public read" ON events
 *     FOR SELECT USING (true);
 *
 *   CREATE POLICY "Public insert" ON events
 *     FOR INSERT WITH CHECK (true);
 *
 *   CREATE POLICY "Public update" ON events
 *     FOR UPDATE USING (true);
 *
 *   CREATE POLICY "Public delete" ON events
 *     FOR DELETE USING (true);
 * 
 */

document.addEventListener("DOMContentLoaded", function () {

    //SUPABASE CONFIG
    const SUPABASE_URL    = "https://ryecyoyhfmxcnzqjhdiq.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5ZWN5b3loZm14Y256cWpoZGlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3Nzg4NTQsImV4cCI6MjA5MzM1NDg1NH0.rZgPm0xa0Bt5zcuKj1dy1PNRx6zUu0oGuefVpp2gxJw";

    const HEADERS = {
        "apikey":        SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type":  "application/json",
        "Prefer":        "return=representation"
    };

    //Supabase REST helpers

    async function dbGetAll() {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/events?order=created_at.desc`,
            { headers: HEADERS }
        );
        if (!res.ok) throw new Error(await res.text());
        return res.json();                       
        // returns array of event objects
    }

    async function dbInsert(ev) {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/events`,
            { method: "POST", headers: HEADERS, body: JSON.stringify(ev) }
        );
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        return rows[0];                          
        // newly inserted row with real id
    }

    async function dbUpdate(id, ev) {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/events?id=eq.${id}`,
            { method: "PATCH", headers: HEADERS, body: JSON.stringify(ev) }
        );
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        return rows[0];
    }

    async function dbDelete(id) {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/events?id=eq.${id}`,
            { method: "DELETE", headers: HEADERS }
        );
        if (!res.ok) throw new Error(await res.text());
    }

    //DEFAULT EVENTS (seeded once if table is empty)
    const DEFAULT_EVENTS = [
        { title: "Admission Open 2026",                      tag: "admission", status: "upcoming", day: "30", month: "Jun", year: "2026", description: "Applications are now open for BCA, MCA, and PhD programmes for the academic year 2026-27. Eligible candidates can fill the application form online through the university portal. Ensure all documents are ready before the deadline.", time: "Last Date: Coming Soon",           location: "University Campus, Sagar" },
        { title: "Exam Form Last Date",                      tag: "exam",      status: "upcoming", day: "15", month: "Apr", year: "2026", description: "Last date to submit examination forms for all BCA and MCA semester examinations. Late fee will be applicable after the deadline. Contact the exam section for any queries.",                                                            time: "April 2026",                    location: "Exam Section, Admin Block" },
        { title: "Workshop on Artificial Intelligence",      tag: "workshop",  status: "upcoming", day: "10", month: "Apr", year: "2026", description: "A hands-on workshop covering Machine Learning, Deep Learning, Neural Networks, and practical AI tools. Guest speakers from industry will share real-world experience. Open to BCA/MCA students. Prior registration required. Limited seats available.", time: "10 April 2026, 10:00 AM onwards", location: "Seminar Hall, CS Department" },
        { title: "Campus Placement Drive 2026",              tag: "placement", status: "ongoing",  day: "01", month: "Mar", year: "2026", description: "The campus placement season is in full swing. Multiple IT and software companies are visiting. Final year students are advised to attend all pre-placement talks, keep their resumes updated, and practice aptitude and coding rounds through the placement cell.", time: "Ongoing — March to May 2026",    location: "Placement Cell, CS Department" },
        { title: "Seminar on Cybersecurity & Data Privacy",  tag: "seminar",   status: "past",     day: "20", month: "Feb", year: "2026", description: "A highly informative guest lecture and seminar by industry experts covering modern cybersecurity threats, overview of the DPDP Act 2023, and best practices for data protection. Students and faculty attended the full-day event.",       time: "20 February 2026",              location: "Seminar Hall, CS Department" },
        { title: "Full Stack Web Development Bootcamp",      tag: "workshop",  status: "past",     day: "12", month: "Jan", year: "2026", description: "A 3-day intensive bootcamp covering the full MERN stack — MongoDB, Express.js, React, and Node.js. Students built and deployed live projects by the end of the program. Certificates were awarded to all participants.",                  time: "12-14 January 2026",            location: "Computer Lab 1, CS Department" },
        { title: "National Seminar on Emerging Technologies",tag: "seminar",   status: "past",     day: "05", month: "Dec", year: "2025", description: "A national-level seminar featuring paper presentations from students and researchers across India. Topics covered Blockchain, IoT, and Cloud Computing. Best paper awards were given in three categories.",                                    time: "5-6 December 2025",             location: "University Auditorium" },
        { title: "Hackathon — InnovateTech 2025",            tag: "workshop",  status: "past",     day: "18", month: "Nov", year: "2025", description: "A 24-hour hackathon where student teams built real-world solutions. Over 15 teams participated with projects spanning health-tech, railways, and fintech. Top 3 teams were felicitated by the HOD.",                                         time: "18-19 November 2025",           location: "CS Department Building" }
    ];

    //  ADMIN SESSION CHECK 
    const isAdmin = sessionStorage.getItem("adminLoggedIn") === "true";

    const adminBar = document.getElementById("admin-bar");
    if (isAdmin && adminBar) adminBar.style.display = "flex";

    const navAuthBtn = document.getElementById("nav-auth-btn");
    if (navAuthBtn && isAdmin) {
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

    const addEventBtn = document.getElementById("addEventBtn");
    if (isAdmin && addEventBtn) {
        addEventBtn.style.display = "inline-flex";
        addEventBtn.addEventListener("click", () => openEventModal(null));
    }

    //LABELS
    const TAG_LABELS    = { workshop: "Workshop", seminar: "Seminar", admission: "Admission", exam: "Exam", placement: "Placement", event: "Event" };
    const STATUS_LABELS = { upcoming: "Upcoming", ongoing: "Ongoing", past: "Past" };

    //LOADING STATE
    function showLoading() {
        const grid = document.getElementById("eventsGrid");
        if (!grid) return;
        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#888;">
                <i class="fa-solid fa-spinner fa-spin" style="font-size:30px;color:#8b0000;"></i>
                <p style="margin-top:14px;font-size:15px;">Loading events from database…</p>
            </div>`;
    }

    function showError(msg) {
        const grid = document.getElementById("eventsGrid");
        if (!grid) return;
        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#888;">
                <i class="fa-solid fa-triangle-exclamation" style="font-size:30px;color:#c0392b;"></i>
                <p style="margin-top:14px;font-size:15px;color:#c0392b;">${msg}</p>
                <button onclick="location.reload()" style="margin-top:16px;padding:9px 22px;
                background:#2c3e50;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">
                    <i class="fa-solid fa-rotate-right"></i> Retry
                </button>
            </div>`;
    }

    //RENDER
    function renderEvents(events) {
        const grid = document.getElementById("eventsGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (!events || events.length === 0) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#888;">
                <i class="fa-solid fa-calendar-xmark" style="font-size:30px;"></i>
                <p style="margin-top:14px;">No events found.</p></div>`;
            return;
        }

        events.forEach(ev => {
            const card = document.createElement("div");
            card.className = "event-card";
            card.dataset.category = `${ev.tag} ${ev.status}`;
            card.dataset.id = ev.id;

            card.innerHTML = `
                <div class="event-badge ${ev.status}">${STATUS_LABELS[ev.status] || ev.status}</div>
                ${isAdmin ? `<div class="admin-card-actions">
                    <button class="card-edit-btn" data-id="${ev.id}" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="card-delete-btn" data-id="${ev.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>` : ""}
                <div class="event-date-block">
                    <span class="day">${ev.day}</span>
                    <span class="month">${ev.month}</span>
                    <span class="year">${ev.year}</span>
                </div>
                <div class="event-details">
                    <span class="event-tag ${ev.tag}">${TAG_LABELS[ev.tag] || ev.tag}</span>
                    <h3>${ev.title}</h3>
                    <p>${ev.description.substring(0, 120)}${ev.description.length > 120 ? '...' : ''}</p>
                    <div class="event-meta">
                        <span><i class="fa-solid fa-clock"></i> ${ev.time}</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${ev.location}</span>
                    </div>
                    <button class="detail-btn" data-id="${ev.id}">View Details</button>
                </div>`;
            grid.appendChild(card);
        });

        grid.querySelectorAll(".detail-btn").forEach(btn => {
            btn.addEventListener("click", () => openDetailModal(parseInt(btn.dataset.id), events));
        });

        if (isAdmin) {
            grid.querySelectorAll(".card-edit-btn").forEach(btn => {
                btn.addEventListener("click", () => openEventModal(parseInt(btn.dataset.id), events));
            });
            grid.querySelectorAll(".card-delete-btn").forEach(btn => {
                btn.addEventListener("click", () => confirmDelete(parseInt(btn.dataset.id)));
            });
        }

        const activeFilter = document.querySelector(".filter-btn.active");
        if (activeFilter) applyFilter(activeFilter.dataset.filter);
    }

    //LOAD EVENTS (with auto-seed)
    async function loadAndRender() {
        showLoading();
        try {
            let events = await dbGetAll();

            // Auto-seed default events if table is empty
            if (events.length === 0) {
                for (const ev of DEFAULT_EVENTS) {
                    await dbInsert(ev);
                }
                events = await dbGetAll();
            }

            renderEvents(events);
        } catch (err) {
            console.error("Supabase load error:", err);
            showError("Could not load events. Check your Supabase setup (see console).");
        }
    }

    //FILTER
    function applyFilter(filter) {
        document.querySelectorAll(".event-card").forEach(card => {
            const cats = card.dataset.category || "";
            card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
        });
    }

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            applyFilter(btn.dataset.filter);
        });
    });

    //DETAIL MODAL
    const detailModal    = document.getElementById("eventModal");
    const closeDetailBtn = document.getElementById("closeModal");

    function openDetailModal(id, events) {
        const ev = events.find(e => e.id === id);
        if (!ev) return;
        document.getElementById("modal-title").textContent = ev.title;
        const tagEl = document.getElementById("modal-tag");
        tagEl.textContent = TAG_LABELS[ev.tag] || ev.tag;
        tagEl.className = `event-tag ${ev.tag}`;
        document.getElementById("modal-desc").textContent = ev.description;
        document.getElementById("modal-date").textContent = ev.time;
        document.getElementById("modal-location").textContent = ev.location;
        detailModal.style.display = "flex";
    }

    if (closeDetailBtn) closeDetailBtn.addEventListener("click", () => detailModal.style.display = "none");
    if (detailModal) detailModal.addEventListener("click", e => { if (e.target === detailModal) detailModal.style.display = "none"; });

    //ADMIN EVENT MODAL
    const eventModal  = document.getElementById("eventEditModal");
    const eModalClose = document.getElementById("eventModalClose");
    const eModalTitle = document.getElementById("eventModalTitle");
    const eSaveBtn    = document.getElementById("eventSaveBtn");
    const eDeleteBtn  = document.getElementById("eventDeleteBtn");
    let editingEventId = null;

    async function openEventModal(id, events) {
        editingEventId = id;
        if (id === null) {
            eModalTitle.textContent = "Add New Event";
            ["eTitle","eDay","eMonth","eYear","eTime","eLocation","eDesc"].forEach(f => {
                const el = document.getElementById(f); if (el) el.value = "";
            });
            document.getElementById("eTag").value    = "workshop";
            document.getElementById("eStatus").value = "upcoming";
            eDeleteBtn.style.display = "none";
        } else {
            // fetch from DB if events not passed
            let ev;
            if (events) {
                ev = events.find(e => e.id === id);
            } else {
                const all = await dbGetAll();
                ev = all.find(e => e.id === id);
            }
            if (!ev) return;
            eModalTitle.textContent = "Edit Event";
            document.getElementById("eTitle").value    = ev.title;
            document.getElementById("eTag").value      = ev.tag;
            document.getElementById("eStatus").value   = ev.status;
            document.getElementById("eDay").value      = ev.day;
            document.getElementById("eMonth").value    = ev.month;
            document.getElementById("eYear").value     = ev.year;
            document.getElementById("eTime").value     = ev.time;
            document.getElementById("eLocation").value = ev.location;
            document.getElementById("eDesc").value     = ev.description;
            eDeleteBtn.style.display = "inline-flex";
        }
        eventModal.style.display = "flex";
        document.getElementById("eTitle").focus();
    }

    function closeEventModal() { eventModal.style.display = "none"; editingEventId = null; }
    if (eModalClose) eModalClose.addEventListener("click", closeEventModal);
    if (eventModal)  eventModal.addEventListener("click", e => { if (e.target === eventModal) closeEventModal(); });

    //SAVE (INSERT or UPDATE)
    if (eSaveBtn) {
        eSaveBtn.addEventListener("click", async () => {
            const title    = document.getElementById("eTitle").value.trim();
            const tag      = document.getElementById("eTag").value;
            const status   = document.getElementById("eStatus").value;
            const day      = document.getElementById("eDay").value.trim()      || "??";
            const month    = document.getElementById("eMonth").value.trim()    || "???";
            const year     = document.getElementById("eYear").value.trim()     || "????";
            const time     = document.getElementById("eTime").value.trim()     || "TBD";
            const location = document.getElementById("eLocation").value.trim() || "CS Department";
            const description = document.getElementById("eDesc").value.trim()  || "No description provided.";

            if (!title) { document.getElementById("eTitle").focus(); return; }

            // Disable button while saving
            eSaveBtn.disabled = true;
            eSaveBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Saving…`;

            try {
                if (editingEventId === null) {
                    await dbInsert({ title, tag, status, day, month, year, description, time, location });
                } else {
                    await dbUpdate(editingEventId, { title, tag, status, day, month, year, description, time, location });
                }
                closeEventModal();
                await loadAndRender();
            } catch (err) {
                console.error("Save error:", err);
                alert("Could not save event. See console for details.");
            } finally {
                eSaveBtn.disabled = false;
                eSaveBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Event`;
            }
        });
    }

    //DELETE from modal
    if (eDeleteBtn) {
        eDeleteBtn.addEventListener("click", async () => {
            if (editingEventId === null) return;
            if (!confirm("Delete this event? This cannot be undone.")) return;
            try {
                await dbDelete(editingEventId);
                closeEventModal();
                await loadAndRender();
            } catch (err) {
                console.error("Delete error:", err);
                alert("Could not delete event. See console for details.");
            }
        });
    }

    //DELETE from card
    async function confirmDelete(id) {
        if (!confirm("Delete this event?")) return;
        try {
            await dbDelete(id);
            await loadAndRender();
        } catch (err) {
            console.error("Delete error:", err);
            alert("Could not delete event.");
        }
    }

    //KEYBOARD CLOSE
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            if (detailModal) detailModal.style.display = "none";
            if (eventModal)  eventModal.style.display  = "none";
        }
    });

    //INIT
    loadAndRender();
});