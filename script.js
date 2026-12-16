/* =====================================
   SKILLATLAS
   Main Application Logic
===================================== */


/* =====================================
   1. APPLICATION DATA
===================================== */

const defaultSkills = [
    {
        id: 1,
        name: "HTML & CSS",
        category: "Frontend",
        progress: 85
    },
    {
        id: 2,
        name: "JavaScript",
        category: "Programming",
        progress: 65
    },
    {
        id: 3,
        name: "Python",
        category: "Programming",
        progress: 75
    },
    {
        id: 4,
        name: "Git & GitHub",
        category: "Development",
        progress: 70
    },
    {
        id: 5,
        name: "Tailwind CSS",
        category: "Frontend",
        progress: 50
    }
];


function loadStoredArray(key) {

    try {

        const value = JSON.parse(localStorage.getItem(key));

        return Array.isArray(value) ? value : null;

    } catch (error) {

        console.warn(`Could not read ${key} from local storage.`, error);

        return null;

    }

}


let skills = (loadStoredArray("skillAtlasSkills") || defaultSkills)
    .filter(skill => skill && typeof skill.name === "string")
    .map((skill, index) => {
        const id = Number(skill.id);
        const progress = Number(skill.progress);

        return {
            id: Number.isFinite(id) ? id : index + 1,
            name: skill.name,
            category: typeof skill.category === "string" ? skill.category : "General",
            progress: Number.isFinite(progress)
                ? Math.max(0, Math.min(100, progress))
                : 0
        };
    });


let sessions = (loadStoredArray("skillAtlasSessions") || [])
    .filter(session => session && typeof session.title === "string")
    .map(session => ({
        id: Number(session.id) || Date.now(),
        title: session.title,
        skillId: Number(session.skillId),
        skillName: typeof session.skillName === "string"
            ? session.skillName
            : "General",
        duration: Number.isFinite(Number(session.duration))
            ? Math.max(0, Number(session.duration))
            : 0,
        confidence: Math.max(1, Math.min(5, Number(session.confidence) || 1)),
        notes: typeof session.notes === "string" ? session.notes : "",
        date: session.date || new Date().toISOString()
    }));


let projects = (loadStoredArray("skillAtlasProjects") || [])
    .filter(project => project && typeof project === "object");


/* =====================================
   2. DOM ELEMENTS
===================================== */

const totalSkills = document.getElementById("totalSkills");

const learningHours = document.getElementById("learningHours");

const totalProjects = document.getElementById("totalProjects");

const totalSessions = document.getElementById("totalSessions");

const skillList = document.getElementById("skillList");

const recentSessions = document.getElementById("recentSessions");

const sessionModal = document.getElementById("sessionModal");

const addSessionBtn = document.getElementById("addSessionBtn");

const closeModal = document.getElementById("closeModal");

const sessionForm = document.getElementById("sessionForm");

const sessionSkill = document.getElementById("sessionSkill");

const themeToggle = document.getElementById("themeToggle");



function saveData() {

    try {

        localStorage.setItem("skillAtlasSkills", JSON.stringify(skills));

        localStorage.setItem("skillAtlasSessions", JSON.stringify(sessions));

        localStorage.setItem("skillAtlasProjects", JSON.stringify(projects));

    } catch (error) {

        console.warn("Could not save SkillAtlas data.", error);

    }

}


/* =====================================
   4. DISPLAY CURRENT DATE
===================================== */

function displayDate() {

    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


/* =====================================
   5. DASHBOARD STATISTICS
===================================== */

function updateStatistics() {

    const totalMinutes = sessions.reduce(
        (total, session) => total + session.duration,
        0
    );

    const hours = totalMinutes / 60;

    totalSkills.textContent = skills.length;

    learningHours.textContent = hours.toFixed(1);

    totalProjects.textContent = projects.length;

    totalSessions.textContent = sessions.length;

}


/* =====================================
   6. DISPLAY SKILLS
===================================== */

function renderSkills() {

    skillList.innerHTML = "";

    if (skills.length === 0) {

        skillList.innerHTML = "<p>No skills added yet.</p>";

        return;

    }

    skills.forEach(skill => {

        const skillHTML = `

            <div class="skill-item">

                <div class="skill-info">

                    <span>${escapeHTML(skill.name)}</span>

                    <span>${skill.progress}%</span>

                </div>

                <div class="progress-track">

                    <div
                        class="progress-fill"
                        style="width: ${skill.progress}%"
                    ></div>

                </div>

            </div>

        `;

        skillList.innerHTML += skillHTML;

    });

}


/* =====================================
   7. POPULATE SKILL SELECT
===================================== */

function populateSkillSelect() {

    sessionSkill.innerHTML = `
        <option value="">Select a skill</option>
    `;

    skills.forEach(skill => {

        const option = document.createElement("option");

        option.value = skill.id;

        option.textContent = skill.name;

        sessionSkill.appendChild(option);

    });

}


/* =====================================
   8. OPEN AND CLOSE MODAL
===================================== */

function setSessionModalOpen(isOpen) {

    sessionModal.classList.toggle("hidden", !isOpen);

    sessionModal.setAttribute("aria-hidden", String(!isOpen));

    if (isOpen) {

        document.getElementById("sessionTitle").focus();

    } else {

        addSessionBtn.focus();

    }

}


addSessionBtn.addEventListener("click", () => {

    populateSkillSelect();

    setSessionModalOpen(true);

});


closeModal.addEventListener("click", () => {

    setSessionModalOpen(false);

});


sessionModal.addEventListener("click", (event) => {

    if (event.target === sessionModal) {

        setSessionModalOpen(false);

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !sessionModal.classList.contains("hidden")) {

        setSessionModalOpen(false);

    }

});


/* =====================================
   9. ADD LEARNING SESSION
===================================== */

sessionForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const title = document.getElementById("sessionTitle").value.trim();

    const skillId = Number(sessionSkill.value);

    const duration = Number(
        document.getElementById("sessionDuration").value
    );

    const confidence = Number(
        document.getElementById("sessionConfidence").value
    );

    const notes = document.getElementById("sessionNotes").value.trim();


    const selectedSkill = skills.find(
        skill => skill.id === skillId
    );


    if (!title || !selectedSkill || duration <= 0) {

        alert("Please enter valid session details.");

        return;

    }


    const newSession = {

        id: Date.now(),

        title: title,

        skillId: skillId,

        skillName: selectedSkill.name,

        duration: duration,

        confidence: confidence,

        notes: notes,

        date: new Date().toISOString()

    };


    sessions.unshift(newSession);


    // Update skill progress

    const improvement = confidence >= 4 ? 2 : 1;

    selectedSkill.progress = Math.min(
        100,
        selectedSkill.progress + improvement
    );


    saveData();


    sessionForm.reset();

    setSessionModalOpen(false);


    renderDashboard();

});


/* =====================================
   10. RECENT SESSIONS
===================================== */

function renderRecentSessions() {

    recentSessions.innerHTML = "";


    if (sessions.length === 0) {

        recentSessions.innerHTML = `
            <p style="color: var(--muted); font-size: 12px;">
                No learning sessions yet. Start your first session!
            </p>
        `;

        return;

    }


    const latestSessions = sessions.slice(0, 5);


    latestSessions.forEach(session => {

        const date = new Date(session.date);

        const formattedDate = date.toLocaleDateString(
            "en-US",
            {
                day: "numeric",
                month: "short"
            }
        );


        const sessionHTML = `

            <div class="session-item">

                <div class="session-icon">
                    ✦
                </div>

                <div class="session-info">

                    <h4>${escapeHTML(session.title)}</h4>

                    <p>
                        ${escapeHTML(session.skillName)}
                        · ${session.duration} minutes
                        · ${formattedDate}
                    </p>

                </div>

            </div>

        `;


        recentSessions.innerHTML += sessionHTML;

    });

}


/* =====================================
   11. LEARNING INSIGHTS
===================================== */

function updateInsight() {

    const insightElement = document.getElementById("learningInsight");

    if (sessions.length === 0) {

        insightElement.textContent =
            "Start recording your learning sessions to discover insights about your progress.";

        return;

    }


    const totalMinutes = sessions.reduce(
        (total, session) => total + session.duration,
        0
    );


    const averageConfidence = sessions.reduce(
        (total, session) => total + session.confidence,
        0
    ) / sessions.length;


    if (averageConfidence >= 4) {

        insightElement.textContent =
            "Excellent work! Your confidence is growing. Keep challenging yourself with practical projects.";

    }

    else if (totalMinutes >= 300) {

        insightElement.textContent =
            "You've invested more than 5 hours in learning. Consistency is building your technical foundation.";

    }

    else {

        insightElement.textContent =
            `You've completed ${sessions.length} learning sessions. Keep practicing and building your confidence!`;

    }

}


/* =====================================
   12. ACTIVITY CHART
   Pure JavaScript + HTML Canvas
===================================== */

function renderActivityChart() {

    const canvas = document.getElementById("activityChart");

    if (!canvas) {

        return;

    }


    const ctx = canvas.getContext("2d");

    if (!ctx) {

        return;

    }


    const width = canvas.clientWidth || canvas.parentElement.clientWidth || 300;

    const height = 240;


    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = width * pixelRatio;

    canvas.height = height * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);


    const today = new Date();

    const days = [];


    for (let i = 6; i >= 0; i--) {

        const date = new Date(today);

        date.setHours(0, 0, 0, 0);

        date.setDate(today.getDate() - i);


        const minutes = sessions
            .filter(session => {

                const sessionDate = new Date(session.date);

                return sessionDate.toDateString() === date.toDateString();

            })
            .reduce((total, session) => total + session.duration, 0);


        days.push({

            label: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),

            value: minutes

        });

    }


    ctx.clearRect(0, 0, width, height);


    const padding = {

        top: 25,

        bottom: 35,

        left: 35,

        right: 15

    };


    const chartWidth = width - padding.left - padding.right;

    const chartHeight = height - padding.top - padding.bottom;


    const maxValue = Math.max(
        60,
        ...days.map(day => day.value)
    );


    // Grid lines

    ctx.strokeStyle = getComputedStyle(document.body)
        .getPropertyValue("--border");

    ctx.lineWidth = 1;


    for (let i = 0; i <= 4; i++) {

        const y = padding.top + (chartHeight / 4) * i;

        ctx.beginPath();

        ctx.moveTo(padding.left, y);

        ctx.lineTo(width - padding.right, y);

        ctx.stroke();

    }


    const points = days.map((day, index) => {

        return {

            x: padding.left +
                (chartWidth / 6) * index,

            y: padding.top +
                chartHeight -
                (day.value / maxValue) * chartHeight,

            value: day.value,

            label: day.label

        };

    });


    // Gradient area

    const gradient = ctx.createLinearGradient(
        0,
        padding.top,
        0,
        height - padding.bottom
    );

    gradient.addColorStop(0, "rgba(139, 92, 246, 0.30)");

    gradient.addColorStop(1, "rgba(139, 92, 246, 0.01)");


    ctx.beginPath();

    ctx.moveTo(points[0].x, points[0].y);


    points.forEach(point => {

        ctx.lineTo(point.x, point.y);

    });


    ctx.lineTo(points[points.length - 1].x, height - padding.bottom);

    ctx.lineTo(points[0].x, height - padding.bottom);

    ctx.closePath();


    ctx.fillStyle = gradient;

    ctx.fill();


    // Chart line

    ctx.beginPath();

    points.forEach((point, index) => {

        if (index === 0) {

            ctx.moveTo(point.x, point.y);

        } else {

            ctx.lineTo(point.x, point.y);

        }

    });


    ctx.strokeStyle = "#a78bfa";

    ctx.lineWidth = 3;

    ctx.lineJoin = "round";

    ctx.lineCap = "round";

    ctx.stroke();


    // Points and labels

    points.forEach(point => {

        ctx.beginPath();

        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);

        ctx.fillStyle = "#a78bfa";

        ctx.fill();


        ctx.fillStyle = getComputedStyle(document.body)
            .getPropertyValue("--muted");

        ctx.font = "10px Inter";

        ctx.textAlign = "center";

        ctx.fillText(
            point.label,
            point.x,
            height - 10
        );

    });

}


/* =====================================
   13. DARK / LIGHT MODE
===================================== */

function initializeTheme() {

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem("skillAtlasTheme");

    } catch (error) {

        console.warn("Could not read the saved theme.", error);

    }

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

    }

    updateThemeButton();

}


function updateThemeButton() {

    themeToggle.textContent = document.body.classList.contains("light-mode")
        ? "☀"
        : "☾";

}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");


    const theme = document.body.classList.contains("light-mode")
        ? "light"
        : "dark";


    try {

        localStorage.setItem("skillAtlasTheme", theme);

    } catch (error) {

        console.warn("Could not save the selected theme.", error);

    }


    updateThemeButton();

    renderActivityChart();

});


/* =====================================
   14. ESCAPE USER INPUT
===================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#39;"

        };

        return entities[character];

    });

}


/* =====================================
   15. RENDER DASHBOARD
===================================== */

function renderDashboard() {

    updateStatistics();

    renderSkills();

    renderRecentSessions();

    updateInsight();

    populateSkillSelect();

    renderActivityChart();

}


function initializeNavigation() {

    const navItems = document.querySelectorAll(".nav-item");

    const breadcrumb = document.querySelector(".breadcrumb");

    navItems.forEach(navItem => {

        navItem.addEventListener("click", event => {

            event.preventDefault();

            navItems.forEach(item => item.classList.remove("active"));

            navItem.classList.add("active");

            const label = navItem.querySelector(".nav-label").textContent.trim();
            const breadcrumbLabel = document.createTextNode(label);
            breadcrumb.replaceChildren(
                document.createTextNode("Workspace "),
                Object.assign(document.createElement("span"), { textContent: "/" }),
                document.createTextNode(" "),
                breadcrumbLabel
            );

            const target = document.querySelector(navItem.getAttribute("href"));

            if (target) {

                target.scrollIntoView({ behavior: "smooth", block: "center" });

            }

        });

    });

    document.querySelectorAll("[data-goto]").forEach(button => {

        button.addEventListener("click", () => {

            const target = document.querySelector(
                `.nav-item[data-page="${button.dataset.goto}"]`
            );

            if (target) {

                target.click();

            }

        });

    });

}


/* =====================================
   16. INITIALIZE APPLICATION
===================================== */

function initializeApp() {

    displayDate();

    initializeTheme();

    initializeNavigation();

    renderDashboard();

}


initializeApp();


/* =====================================
   17. RESPONSIVE CHART
===================================== */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        renderActivityChart();

    }, 150);

});