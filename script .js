// SMART LEARN X - Dashboard JavaScript

let currentClass = 9;

const scienceChapters = [
    "Cell",
    "Tissues",
    "Reproduction",
    "Diversity",
    "Exploring Mixtures and their Separation",
    "Structure of an Atom",
    "Atoms and Molecules",
    "Earth as a System: Energy, Matter & Life",
    "Motion",
    "Force and Laws of Motion",
    "Work, Energy and Simple Machines",
    "Sound"
];

function showSection(sectionId, button) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(sectionId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    document.querySelectorAll(".sidebar button").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    const titles = {
        dashboard: "Dashboard",
        subjects: "My Subjects",
        classPage: "Choose Subject",
        sciencePage: "Science Chapters",
        chapterPage: "Chapter Study",
        performance: "My Performance",
        settings: "Settings",
        comingPage: "Coming Soon"
    };

    const heading = document.getElementById("pageTitle");

    if (heading) {
        heading.textContent = titles[sectionId] || "SMART LEARN X";
    }

    window.scrollTo(0, 0);
}

function openClass(classNumber) {
    currentClass = classNumber;

    const title = document.getElementById("classTitle");

    if (title) {
        title.textContent = "Class " + classNumber + " Subjects";
    }

    showSection("classPage");
}

function backToClass() {
    showSection("classPage");
}

function openScience() {
    const title = document.getElementById("scienceTitle");

    if (title) {
        title.textContent = "Class " + currentClass + " Science";
    }

    const list = document.getElementById("chapterList");

    if (list) {
        list.innerHTML = "";

        scienceChapters.forEach((chapter, index) => {
            const card = document.createElement("div");

            card.className = "chapter-card";

            card.innerHTML = `
                <h3>Chapter ${index + 1}</h3>
                <p>${chapter}</p>
                <p>Open Study Material →</p>
            `;

            card.addEventListener("click", () => {
                openChapter(index);
            });

            list.appendChild(card);
        });
    }

    showSection("sciencePage");
}

function openChapter(index) {
    const chapter = scienceChapters[index];

    const title = document.getElementById("chapterTitle");
    const content = document.getElementById("chapterContent");

    if (title) {
        title.textContent = "Chapter " + (index + 1) + ": " + chapter;
    }

    if (content) {
        content.innerHTML = `
            <div class="content-card">
                <h2>${chapter}</h2>
                <h3>Study Notes</h3>
                <p>Welcome to the study section of ${chapter}.</p>
                <p>Chapter-wise notes, important questions and MCQ practice will be added here.</p>
                <h3>Important Questions</h3>
                <p>Study material coming soon.</p>
                <h3>MCQ Practice</h3>
                <p>Quiz questions coming soon.</p>
            </div>
        `;
    }

    showSection("chapterPage");
}

function comingSoon(subject) {
    const title = document.getElementById("comingTitle");
    const message = document.getElementById("comingMessage");

    if (title) {
        title.textContent = subject;
    }

    if (message) {
        message.textContent = subject + " study material is being prepared.";
    }

    showSection("comingPage");
}

// Open Dashboard when the website loads
document.addEventListener("DOMContentLoaded", function () {
    showSection("dashboard");
});