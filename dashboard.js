let currentClass = 9;

// =====================================
// SMART LEARN X - MAIN DASHBOARD
// =====================================

function showSection(sectionId, button) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    const page = document.getElementById(sectionId);

    if (page) {
        page.classList.remove("hidden");
    }

    document.querySelectorAll(".menu-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    const titles = {
        dashboard: "Student Dashboard",
        subjects: "My Subjects",
        performance: "My Performance",
        settings: "Settings",
        classPage: "Choose Your Subject",
        sciencePage: "Science Chapters",
        chapterPage: "Chapter Study",
        comingPage: "Coming Soon"
    };

    const pageTitle = document.getElementById("pageTitle");

    if (pageTitle) {
        pageTitle.textContent = titles[sectionId] || "SMART LEARN X";
    }
}

// =====================================
// CLASS 9 AND CLASS 10
// =====================================

function openClass(classNumber) {
    currentClass = classNumber;

    const title = document.getElementById("classTitle");

    if (title) {
        title.textContent = "Class " + classNumber + " Subjects";
    }

    showSection("classPage");
}

function backToClass() {
    openClass(currentClass);
}

function comingSoon(subject) {
    const title = document.getElementById("comingTitle");
    const message = document.getElementById("comingMessage");

    if (title) {
        title.textContent = subject;
    }

    if (message) {
        message.textContent = "Study material for " + subject + " will be available soon.";
    }

    showSection("comingPage");
}

// =====================================
// CLASS 9 SCIENCE DATA
// =====================================

const class9ScienceData = [
{
 title: "Cell",
 notes: [
  "Cell is the basic structural and functional unit of life.",
  "Robert Hooke discovered cells in cork in 1665.",
  "The nucleus controls the activities of the cell.",
  "Mitochondria release energy through cellular respiration."
 ],
 questions: [
  ["What is a cell?", "A cell is the basic structural and functional unit of life."],
  ["Who discovered the cell?", "Robert Hooke discovered cells in cork in 1665."]
 ],
 mcqs: [
  ["Who discovered the cell?", ["Robert Hooke","Newton","Darwin","Einstein"], 0],
  ["Which is called the powerhouse of the cell?", ["Nucleus","Mitochondria","Ribosome","Vacuole"], 1],
  ["Which organelle controls cell activities?", ["Cell wall","Cytoplasm","Nucleus","Vacuole"], 2]
 ]
},
{
 title: "Tissues",
 notes: [
  "A tissue is a group of similar cells performing a specific function.",
  "Plant tissues are classified as meristematic and permanent tissues.",
  "Xylem transports water and minerals.",
  "Phloem transports food in plants."
 ],
 questions: [
  ["What is a tissue?", "A tissue is a group of similar cells working together."],
  ["What is the function of xylem?", "Xylem transports water and minerals in plants."]
 ],
 mcqs: [
  ["Which tissue transports water?", ["Phloem","Xylem","Muscular","Nervous"], 1],
  ["Which tissue helps in movement?", ["Nervous","Epithelial","Muscular","Xylem"], 2],
  ["Which tissue carries messages?", ["Nervous","Xylem","Phloem","Epidermis"], 0]
 ]
},
{
 title: "Reproduction",
 notes: [
  "Reproduction is the process by which organisms produce offspring.",
  "Asexual reproduction generally involves one parent.",
  "Sexual reproduction involves the fusion of male and female gametes.",
  "Pollination is the transfer of pollen from anther to stigma."
 ],
 questions: [
  ["What is reproduction?", "It is the process by which organisms produce new individuals."],
  ["What is fertilisation?", "It is the fusion of male and female gametes."]
 ],
 mcqs: [
  ["Fusion of gametes is called:", ["Fission","Budding","Fertilisation","Fragmentation"], 2],
  ["Which flower part produces pollen?", ["Stigma","Anther","Ovary","Sepal"], 1],
  ["Binary fission is:", ["Sexual","Asexual","Pollination","Fertilisation"], 1]
 ]
},
{
 title: "Diversity",
 notes: [
  "Biodiversity means the variety of living organisms.",
  "Classification helps us study organisms systematically.",
  "R. H. Whittaker proposed the five-kingdom classification.",
  "The five kingdoms include Monera, Protista, Fungi, Plantae and Animalia."
 ],
 questions: [
  ["What is biodiversity?", "Biodiversity is the variety of living organisms."],
  ["Who proposed the five-kingdom classification?", "R. H. Whittaker."]
 ],
 mcqs: [
  ["Who proposed five-kingdom classification?", ["Darwin","Whittaker","Hooke","Mendel"], 1],
  ["Which kingdom contains prokaryotes?", ["Monera","Plantae","Animalia","Fungi"], 0],
  ["Animals with a backbone are:", ["Invertebrates","Vertebrates","Protists","Fungi"], 1]
 ]
},
{
 title: "Exploring Mixtures and their Separation",
 notes: [
  "A pure substance contains only one kind of particles.",
  "A mixture contains two or more substances physically combined.",
  "A homogeneous mixture has uniform composition.",
  "Filtration separates an insoluble solid from a liquid."
 ],
 questions: [
  ["What is a mixture?", "A mixture contains two or more substances physically combined."],
  ["What is filtration?", "Filtration separates an insoluble solid from a liquid."]
 ],
 mcqs: [
  ["Sand and water can be separated by:", ["Filtration","Sublimation","Melting","Freezing"], 0],
  ["Air is a:", ["Pure element","Homogeneous mixture","Compound","Metal"], 1],
  ["Salt from seawater can be obtained by:", ["Evaporation","Magnetism","Sieving","Handpicking"], 0]
 ]
},
{
 title: "Structure of an Atom",
 notes: [
  "Atoms contain protons, neutrons and electrons.",
  "Protons have a positive charge.",
  "Electrons have a negative charge.",
  "The nucleus contains protons and neutrons."
 ],
 questions: [
  ["What is atomic number?", "Atomic number is the number of protons in an atom."],
  ["Where are protons and neutrons found?", "They are found in the nucleus."]
 ],
 mcqs: [
  ["Which particle has a negative charge?", ["Proton","Neutron","Electron","Nucleus"], 2],
  ["Atomic number equals the number of:", ["Neutrons","Protons","Shells","Molecules"], 1],
  ["The nucleus contains:", ["Electrons only","Protons and neutrons","Only electrons","Only neutrons"], 1]
 ]
},
{
 title: "Atoms and Molecules",
 notes: [
  "A molecule is formed when atoms combine chemically.",
  "Lavoisier gave the law of conservation of mass.",
  "A chemical formula represents the composition of a substance.",
  "One mole contains approximately 6.022 × 10²³ particles."
 ],
 questions: [
  ["State the law of conservation of mass.", "Mass can neither be created nor destroyed in a chemical reaction."],
  ["What is one mole?", "One mole contains approximately 6.022 × 10²³ particles."]
 ],
 mcqs: [
  ["Who gave the law of conservation of mass?", ["Dalton","Lavoisier","Proust","Rutherford"], 1],
  ["What is the formula of water?", ["CO2","O2","H2O","NaCl"], 2],
  ["Avogadro number is:", ["6.022 × 10²³","3 × 10⁸","9.8","100"], 0]
 ]
},
{
 title: "Earth as a System: Energy, Matter & Life",
 notes: [
  "Earth supports life because of suitable conditions.",
  "The atmosphere is the layer of gases around Earth.",
  "The hydrosphere includes water on Earth.",
  "The biosphere includes regions where living organisms exist."
 ],
 questions: [
  ["What is the atmosphere?", "The atmosphere is the layer of gases surrounding Earth."],
  ["What is the biosphere?", "The biosphere is the part of Earth where life exists."]
 ],
 mcqs: [
  ["The layer of gases around Earth is:", ["Hydrosphere","Atmosphere","Lithosphere","Biosphere"], 1],
  ["All water on Earth forms the:", ["Biosphere","Lithosphere","Hydrosphere","Atmosphere"], 2],
  ["The main energy source for most ecosystems is:", ["Moon","Sun","Soil","Rocks"], 1]
 ]
},
{
 title: "Motion",
 notes: [
  "Motion is a change in position with time.",
  "Speed is distance travelled per unit time.",
  "Velocity is displacement per unit time.",
  "Acceleration is the rate of change of velocity."
 ],
 questions: [
  ["Define speed.", "Speed is distance travelled per unit time."],
  ["What is acceleration?", "Acceleration is the rate of change of velocity."]
 ],
 mcqs: [
  ["SI unit of speed is:", ["km","m/s","m2","kg"], 1],
  ["Which quantity has direction?", ["Distance","Speed","Velocity","Time"], 2],
  ["Rate of change of velocity is:", ["Speed","Acceleration","Distance","Mass"], 1]
 ]
},
{
 title: "Force and Laws of Motion",
 notes: [
  "Force is a push or pull.",
  "Newton's first law is also called the law of inertia.",
  "Newton's second law gives F = ma.",
  "Momentum is the product of mass and velocity."
 ],
 questions: [
  ["State Newton's first law.", "An object remains at rest or in uniform straight-line motion unless acted upon by an unbalanced external force."],
  ["Write Newton's second law formula.", "F = ma."]
 ],
 mcqs: [
  ["SI unit of force is:", ["Joule","Newton","Watt","Pascal"], 1],
  ["Law of inertia is:", ["First law","Second law","Third law","None"], 0],
  ["Momentum equals:", ["Mass × velocity","Mass ÷ time","Force × distance","Speed × time"], 0]
 ]
},
{
 title: "Work, Energy and Simple Machines",
 notes: [
  "Work is done when force produces displacement in its direction.",
  "The SI unit of work is joule.",
  "Kinetic energy is the energy of motion.",
  "Power is the rate of doing work."
 ],
 questions: [
  ["What is kinetic energy?", "Kinetic energy is the energy possessed by a moving object."],
  ["Define power.", "Power is the rate of doing work."]
 ],
 mcqs: [
  ["SI unit of work is:", ["Watt","Joule","Newton","Metre"], 1],
  ["Energy of motion is:", ["Potential","Kinetic","Chemical","Sound"], 1],
  ["Power is the rate of:", ["Doing work","Changing mass","Changing colour","Cooling"], 0]
 ]
},
{
 title: "Sound",
 notes: [
  "Sound is produced by vibrating objects.",
  "Sound requires a material medium to travel.",
  "Frequency is the number of vibrations per second.",
  "The SI unit of frequency is hertz."
 ],
 questions: [
  ["How is sound produced?", "Sound is produced by vibrating objects."],
  ["Can sound travel through vacuum?", "No, sound requires a material medium."]
 ],
 mcqs: [
  ["Sound is produced by:", ["Heating","Vibrations","Melting","Freezing"], 1],
  ["SI unit of frequency is:", ["Decibel","Hertz","Metre","Joule"], 1],
  ["Sound cannot travel through:", ["Air","Water","Steel","Vacuum"], 3]
 ]
}
];

// =====================================
// OPEN SCIENCE
// =====================================

function openScience() {
    if (currentClass === 10) {
        if (typeof openClass10Science === "function") {
            openClass10Science();
        } else {
            comingSoon("Class 10 Science");
        }
        return;
    }

    const title = document.getElementById("scienceTitle");
    const list = document.getElementById("chapterList");

    if (!list) {
        comingSoon("Class 9 Science");
        return;
    }

    if (title) {
        title.textContent = "Class 9 Science Chapters";
    }

    list.innerHTML = "";

    class9ScienceData.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        card.innerHTML =
            "<h3>Chapter " + (index + 1) + "</h3>" +
            "<p>" + chapter.title + "</p>" +
            "<b>Open Chapter →</b>";

        card.addEventListener("click", function () {
            openChapter(index);
        });

        list.appendChild(card);
    });

    showSection("sciencePage");
}

// =====================================
// OPEN SCIENCE CHAPTER
// =====================================

function openChapter(index) {
    const chapter = class9ScienceData[index];

    if (!chapter) return;

    const title = document.getElementById("chapterTitle");
    const content = document.getElementById("chapterContent");

    if (!title || !content) {
        return;
    }

    title.textContent = "Chapter " + (index + 1) + ": " + chapter.title;
    content.innerHTML = "";

    // NOTES
    const notesBox = document.createElement("div");
    notesBox.className = "content-card";

    const notesTitle = document.createElement("h2");
    notesTitle.textContent = "📘 Chapter Notes";
    notesBox.appendChild(notesTitle);

    chapter.notes.forEach(note => {
        const p = document.createElement("p");
        p.textContent = "• " + note;
        notesBox.appendChild(p);
    });

    content.appendChild(notesBox);

    // QUESTIONS
    const questionsBox = document.createElement("div");
    questionsBox.className = "content-card";

    const questionsTitle = document.createElement("h2");
    questionsTitle.textContent = "📝 Important Questions & Answers";
    questionsBox.appendChild(questionsTitle);

    chapter.questions.forEach((item, i) => {
        const q = document.createElement("h3");
        q.textContent = (i + 1) + ". " + item[0];

        const a = document.createElement("p");
        a.textContent = "Answer: " + item[1];

        questionsBox.append(q, a);
    });

    content.appendChild(questionsBox);

    // MCQ PRACTICE
    const mcqBox = document.createElement("div");
    mcqBox.className = "content-card";

    const mcqTitle = document.createElement("h2");
    mcqTitle.textContent = "🎯 MCQ Practice";
    mcqBox.appendChild(mcqTitle);

    let score = 0;
    let attempted = 0;

    const scoreLine = document.createElement("h3");
    scoreLine.textContent = "Score: 0 / " + chapter.mcqs.length;
    mcqBox.appendChild(scoreLine);

    chapter.mcqs.forEach((mcq, qIndex) => {
        const questionBox = document.createElement("div");
        questionBox.className = "mcq-box";

        const q = document.createElement("h3");
        q.textContent = (qIndex + 1) + ". " + mcq[0];
        questionBox.appendChild(q);

        const feedback = document.createElement("p");

        mcq[1].forEach((option, optionIndex) => {
            const button = document.createElement("button");
            button.className = "mcq-option";
            button.textContent =
                String.fromCharCode(65 + optionIndex) + ". " + option;

            button.addEventListener("click", function () {
                if (questionBox.dataset.answered === "yes") return;

                questionBox.dataset.answered = "yes";
                attempted++;

                if (optionIndex === mcq[2]) {
                    score++;
                    feedback.textContent = "✅ Correct Answer!";
                } else {
                    feedback.textContent =
                        "❌ Correct Answer: " + mcq[1][mcq[2]];
                }

                scoreLine.textContent =
                    "Score: " + score + " / " + chapter.mcqs.length +
                    " | Attempted: " + attempted;

                questionBox.querySelectorAll("button").forEach(btn => {
                    btn.disabled = true;
                });
            });

            questionBox.appendChild(button);
        });

        questionBox.appendChild(feedback);
        mcqBox.appendChild(questionBox);
    });

    content.appendChild(mcqBox);

    showSection("chapterPage");
}

// =====================================
// MATHEMATICS
// =====================================

function openMathForClass() {
    if (currentClass === 9) {
        if (typeof openClass9Math === "function") {
            openClass9Math();
        } else {
            comingSoon("Class 9 Mathematics");
        }
        return;
    }

    if (currentClass === 10) {
        if (typeof openClass10Math === "function") {
            openClass10Math();
        } else {
            comingSoon("Class 10 Mathematics");
        }
    }
}

// =====================================
// SOCIAL SCIENCE
// =====================================

const class9SSTData = [
    {
        title: "Understanding Social Science",

        notes: [
            "Social Science is the systematic study of human society and relationships.",
            "It helps us understand people, culture, environment, economy and government.",
            "Geography studies the Earth, places, environment and human activities.",
            "History studies past events, people and societies.",
            "Political Science studies government, democracy, power and citizens' rights.",
            "Economics studies resources, production, distribution and consumption.",
            "These four disciplines are connected and help us understand society.",
            "Social Science encourages equality, diversity, inclusion and sustainability."
        ],

        questions: [
            {
                q: "What is Social Science?",
                a: "Social Science is the systematic study of human society, relationships and institutions."
            },
            {
                q: "Name four major disciplines of Social Science.",
                a: "Geography, History, Political Science and Economics."
            },
            {
                q: "Why do we study Social Science?",
                a: "We study it to understand society, environment, economy, government and human relationships."
            }
        ],

        mcqs: [
            {
                q: "Which subject studies past events?",
                options: ["Geography", "History", "Economics", "Biology"],
                answer: 1
            },
            {
                q: "Which discipline studies the economy?",
                options: ["History", "Political Science", "Economics", "Geography"],
                answer: 2
            },
            {
                q: "Which subject studies the Earth and places?",
                options: ["Geography", "History", "Economics", "Political Science"],
                answer: 0
            },
            {
                q: "Which discipline studies government and democracy?",
                options: ["Economics", "Political Science", "History", "Geography"],
                answer: 1
            }
        ]
    },

    {
        title: "Shaping of the Earth's Surface",

        notes: [
            "The Earth has three main internal layers: crust, mantle and core.",
            "The outer solid layer of the Earth is called the crust.",
            "The theory of plate tectonics explains the movement of Earth's large plates.",
            "The movement of tectonic plates can cause earthquakes and help form mountains.",
            "Weathering is the breaking down of rocks at or near the Earth's surface.",
            "Erosion is the wearing away and removal of rock and soil by natural agents.",
            "Rivers, wind, waves, glaciers and underground water shape the Earth's surface.",
            "Mountains, plateaus and plains are major landforms.",
            "Landslides, avalanches and earthquakes are natural hazards.",
            "Disaster preparedness and awareness help reduce risks."
        ],

        questions: [
            {
                q: "Name the three main layers of the Earth.",
                a: "The crust, mantle and core."
            },
            {
                q: "What is plate tectonics?",
                a: "Plate tectonics is the theory that Earth's outer rigid plates move slowly over the underlying layer."
            },
            {
                q: "What is weathering?",
                a: "Weathering is the breaking down of rocks at or near the Earth's surface."
            },
            {
                q: "Name any four agents of erosion.",
                a: "Rivers, wind, waves and glaciers."
            },
            {
                q: "What is a landform?",
                a: "A landform is a natural physical feature of the Earth's surface, such as a mountain, plateau or plain."
            }
        ],

        mcqs: [
            {
                q: "Which is the outermost main layer of the Earth?",
                options: ["Core", "Mantle", "Crust", "Inner Core"],
                answer: 2
            },
            {
                q: "Which theory explains the movement of Earth's plates?",
                options: ["Cell Theory", "Plate Tectonics", "Theory of Relativity", "Atomic Theory"],
                answer: 1
            },
            {
                q: "Which of these is an agent of erosion?",
                options: ["Wind", "Sunlight only", "Moonlight", "Stars"],
                answer: 0
            },
            {
                q: "Which process breaks rocks into smaller pieces?",
                options: ["Deposition", "Weathering", "Condensation", "Evaporation"],
                answer: 1
            },
            {
                q: "Which is a major landform?",
                options: ["Cloud", "Mountain", "Rain", "Wind"],
                answer: 1
            }
        ]
    }
];

const class9SSTChapters = class9SSTData.map(chapter => chapter.title);

function openClass9SocialScience() {
    if (currentClass === 10) {
        comingSoon("Class 10 Social Science");
        return;
    }

    const title = document.getElementById("scienceTitle");
    const list = document.getElementById("chapterList");

    if (!list) {
        comingSoon("Class 9 Social Science");
        return;
    }

    if (title) {
        title.textContent = "Class 9 Social Science";
    }

    list.innerHTML = "";

    class9SSTData.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        const heading = document.createElement("h3");
        heading.textContent = "Chapter " + (index + 1);

        const name = document.createElement("p");
        name.textContent = chapter.title;

        const buttonText = document.createElement("b");
        buttonText.textContent = "Open Chapter →";

        card.append(heading, name, buttonText);
        card.addEventListener("click", () => openSSTChapter(index));

        list.appendChild(card);
    });

    showSection("sciencePage");
}

function openSSTChapter(index) {
    const chapter = class9SSTData[index];

    if (!chapter) return;

    const title = document.getElementById("chapterTitle");
    const content = document.getElementById("chapterContent");

    if (!title || !content) return;

    title.textContent = chapter.title;
    content.innerHTML = "";

    // NOTES
    const notesBox = document.createElement("div");
    notesBox.className = "content-card";

    const notesHeading = document.createElement("h2");
    notesHeading.textContent = "📘 Chapter Notes";
    notesBox.appendChild(notesHeading);

    chapter.notes.forEach((note, i) => {
        const p = document.createElement("p");
        p.textContent = (i + 1) + ". " + note;
        notesBox.appendChild(p);
    });

    content.appendChild(notesBox);

    // IMPORTANT QUESTIONS
    const questionBox = document.createElement("div");
    questionBox.className = "content-card";

    const questionHeading = document.createElement("h2");
    questionHeading.textContent = "📝 Important Questions & Answers";
    questionBox.appendChild(questionHeading);

    chapter.questions.forEach((item, i) => {
        const q = document.createElement("h3");
        q.textContent = (i + 1) + ". " + item.q;

        const a = document.createElement("p");
        a.textContent = "Answer: " + item.a;

        questionBox.append(q, a);
    });

    content.appendChild(questionBox);

    // MCQ QUIZ
    const quizBox = document.createElement("div");
    quizBox.className = "content-card";

    const quizHeading = document.createElement("h2");
    quizHeading.textContent = "🎯 MCQ Practice Quiz";
    quizBox.appendChild(quizHeading);

    const selectedAnswers = {};

    chapter.mcqs.forEach((mcq, i) => {
        const q = document.createElement("h3");
        q.textContent = (i + 1) + ". " + mcq.q;
        quizBox.appendChild(q);

        mcq.options.forEach((option, j) => {
            const label = document.createElement("label");
            label.style.display = "block";
            label.style.margin = "10px 0";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "sstQuestion" + i;
            radio.value = j;

            radio.addEventListener("change", () => {
                selectedAnswers[i] = j;
            });

            label.append(radio, document.createTextNode(" " + option));
            quizBox.appendChild(label);
        });
    });

    const result = document.createElement("p");

    const submit = document.createElement("button");
    submit.textContent = "Submit Quiz";

    submit.addEventListener("click", () => {
        if (Object.keys(selectedAnswers).length !== chapter.mcqs.length) {
            result.textContent = "Please answer all questions first!";
            return;
        }

        let score = 0;

        chapter.mcqs.forEach((mcq, i) => {
            if (selectedAnswers[i] === mcq.answer) {
                score++;
            }
        });

        result.textContent =
            "Your Score: " + score + " / " + chapter.mcqs.length;

        submit.disabled = true;
    });

    quizBox.append(submit, result);
    content.appendChild(quizBox);

    showSection("chapterPage");
}
function openMathForClass() {
    if (currentClass === 10) {
        if (typeof openClass10Math === "function") {
            openClass10Math();
        } else {
            alert("Class 10 Mathematics file is not loaded!");
        }
        return;
    }

    if (currentClass === 9) {
        if (typeof openClass9Math === "function") {
            openClass9Math();
        } else {
            comingSoon("Class 9 Mathematics");
        }
    }
}
// =================================
// SMART LEARN X - QUIZ ARENA
// =================================

const quizData = [
    {
        question: "Which organelle is called the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Lysosome"],
        answer: 1
    },
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Watt", "Newton", "Pascal"],
        answer: 2
    },
    {
        question: "Which tissue transports water in plants?",
        options: ["Phloem", "Xylem", "Muscle", "Nervous"],
        answer: 1
    },
    {
        question: "What is the chemical formula of water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        answer: 1
    },
    {
        question: "Which law is also called the law of inertia?",
        options: ["First Law", "Second Law", "Third Law", "Gravitation Law"],
        answer: 0
    }
];

let quizPosition = 0;
let quizPoints = 0;
let quizCorrect = 0;
let quizWrong = 0;
let quizSeconds = 15;
let quizClock = null;
let quizLocked = false;

function startQuizArena() {
    quizPosition = 0;
    quizPoints = 0;
    quizCorrect = 0;
    quizWrong = 0;
    showQuizArenaQuestion();
}

function showQuizArenaQuestion() {
    const area = document.getElementById("quizContent");

    if (!area) {
        alert("Quiz content area nahi mila. HTML section check karein.");
        return;
    }

    clearInterval(quizClock);

    if (quizPosition >= quizData.length) {
        showQuizArenaResult();
        return;
    }

    quizLocked = false;
    quizSeconds = 15;

    const q = quizData[quizPosition];

    area.innerHTML = `
        <h2>Question ${quizPosition + 1} / ${quizData.length}</h2>
        <h3>${q.question}</h3>
        <h3 id="quizCountdown">⏱️ 15 Seconds</h3>
        <div class="quiz-options">
            ${q.options.map((option, index) => `
                <button class="quiz-option"
                    onclick="checkQuizAnswer(${index})">
                    ${option}
                </button>
            `).join("")}
        </div>
        <p>⭐ Score: ${quizPoints}</p>
    `;

    quizClock = setInterval(() => {
        quizSeconds--;

        const timer = document.getElementById("quizCountdown");

        if (timer) timer.textContent = `⏱️ ${quizSeconds} Seconds`;

        if (quizSeconds <= 0) {
            clearInterval(quizClock);
            if (!quizLocked) {
                quizLocked = true;
                quizWrong++;
                setTimeout(nextQuizArenaQuestion, 700);
            }
        }
    }, 1000);
}

function checkQuizAnswer(selected) {
    if (quizLocked) return;

    quizLocked = true;
    clearInterval(quizClock);

    const correct = quizData[quizPosition].answer;
    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correct) {
            button.style.background = "#168653";
            button.style.color = "white";
        } else if (index === selected) {
            button.style.background = "#c0392b";
            button.style.color = "white";
        }
    });

    if (selected === correct) {
        quizPoints += 10;
        quizCorrect++;
    } else {
        quizWrong++;
    }

    setTimeout(nextQuizArenaQuestion, 1200);
}

function nextQuizArenaQuestion() {
    quizPosition++;
    showQuizArenaQuestion();
}

function showQuizArenaResult() {
    clearInterval(quizClock);

    const area = document.getElementById("quizContent");
    const accuracy = Math.round(
        (quizCorrect / quizData.length) * 100
    );

    area.innerHTML = `
        <div class="quiz-result">
            <h1>🏆 Quiz Completed!</h1>
            <h2>${quizPoints} / ${quizData.length * 10}</h2>
            <h3>Final Score</h3>
            <p>✅ Correct Answers: ${quizCorrect}</p>
            <p>❌ Wrong Answers: ${quizWrong}</p>
            <p>🎯 Accuracy: ${accuracy}%</p>
            <button onclick="startQuizArena()">
                🔄 Play Again
            </button>
        </div>
    `;
}
// SMART LEARN X - PRACTICE ZONE

function openPractice(mode) {
    const area = document.getElementById("practiceContent");

    if (!area) {
        alert("Practice Content section nahi mila!");
        return;
    }

    let title = "";
    let description = "";

    if (mode === "important") {
        title = "⭐ Important Questions";
        description = "Chapter-wise important questions ki practice karein.";
    } 
    else if (mode === "previous") {
        title = "📚 Previous Year Questions";
        description = "Previous year question papers ki practice karein.";
    } 
    else if (mode === "mock") {
        title = "📋 Mock Tests";
        description = "Apni exam preparation test karein.";
    }

    area.innerHTML = `
        <div class="practice-panel">
            <h2>${title}</h2>
            <p>${description}</p>

            <label>Select Your Class:</label>
            <select id="practiceClass">
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
            </select>

            <label>Select Subject:</label>
            <select id="practiceSubject">
                <option>Science</option>
                <option>Mathematics</option>
                <option>Social Science</option>
                <option>English</option>
                <option>Hindi</option>
            </select>

            <button onclick="beginPractice('${mode}')">
                🚀 Continue
            </button>
        </div>
    `;
}

const practiceQuestions = [
    {
        question: "Which organelle is called the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Lysosome"],
        answer: 1
    },
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: 1
    },
    {
        question: "Which tissue transports water in plants?",
        options: ["Phloem", "Xylem", "Muscle", "Nervous"],
        answer: 1
    },
    {
        question: "What is the chemical formula of water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        answer: 1
    },
    {
        question: "Which law is called the law of inertia?",
        options: ["First Law", "Second Law", "Third Law", "Gravitation Law"],
        answer: 0
    }
];

let practiceIndex = 0;
let practiceScore = 0;
let practiceCorrect = 0;

function beginPractice(mode) {
    practiceIndex = 0;
    practiceScore = 0;
    practiceCorrect = 0;

    const selectedClass = document.getElementById("practiceClass").value;
    const subject = document.getElementById("practiceSubject").value;

    showPracticeQuestion(selectedClass, subject, mode);
}

function showPracticeQuestion(selectedClass, subject, mode) {
    const area = document.getElementById("practiceContent");

    if (practiceIndex >= practiceQuestions.length) {
        area.innerHTML = `
            <h1>🏆 Practice Completed!</h1>
            <h2>Score: ${practiceScore}/50</h2>
            <p>Correct Answers: ${practiceCorrect}</p>
            <button onclick="beginPractice('${mode}')">Try Again</button>
        `;
        return;
    }

    const q = practiceQuestions[practiceIndex];

    area.innerHTML = `
        <h2>📝 Class ${selectedClass} - ${subject}</h2>
        <p>Question ${practiceIndex + 1} / ${practiceQuestions.length}</p>
        <h3>${q.question}</h3>
        ${q.options.map((option, index) => `
            <button class="practice-option"
                onclick="checkPracticeAnswer(${index}, '${selectedClass}', '${subject}', '${mode}')">
                ${option}
            </button>
        `).join("")}
        <p>⭐ Score: ${practiceScore}</p>
    `;
}

function checkPracticeAnswer(selected, selectedClass, subject, mode) {
    const q = practiceQuestions[practiceIndex];
    const buttons = document.querySelectorAll(".practice-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.answer) {
            button.style.background = "#168653";
            button.style.color = "white";
        } else if (index === selected) {
            button.style.background = "#c0392b";
            button.style.color = "white";
        }
    });

    if (selected === q.answer) {
        practiceScore += 10;
        practiceCorrect++;
    }

    setTimeout(() => {
        practiceIndex++;
        showPracticeQuestion(selectedClass, subject, mode);
    }, 1000);
}
// SMART LEARN X - STUDY PLANNER

let studyTasks = [];

function addStudyTask() {
    const subject = document.getElementById("plannerSubject").value.trim();
    const chapter = document.getElementById("plannerChapter").value.trim();
    const date = document.getElementById("plannerDate").value;
    const start = document.getElementById("plannerStart").value;
    const end = document.getElementById("plannerEnd").value;

    if (!subject || !chapter || !date || !start || !end) {
        alert("Please fill all study task details!");
        return;
    }

    if (end <= start) {
        alert("End time must be after start time!");
        return;
    }

    studyTasks.push({
        subject,
        chapter,
        date,
        start,
        end,
        completed: false
    });

    document.getElementById("plannerSubject").value = "";
    document.getElementById("plannerChapter").value = "";

    renderStudyTasks();
}

function renderStudyTasks() {
    const area = document.getElementById("plannerTasks");

    if (!area) return;

    if (studyTasks.length === 0) {
        area.innerHTML = "<p>No study tasks added yet.</p>";
        updatePlannerProgress();
        return;
    }

    area.innerHTML = studyTasks.map((task, index) => `
        <div class="planner-task">
            <h3>${task.completed ? "✅" : "📘"} ${task.subject}</h3>
            <p>Chapter: ${task.chapter}</p>
            <p>📅 ${task.date}</p>
            <p>⏰ ${task.start} - ${task.end}</p>
            <label>
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleStudyTask(${index})">
                Mark as Completed
            </label>
            <button onclick="deleteStudyTask(${index})">🗑️ Delete</button>
        </div>
    `).join("");

    updatePlannerProgress();
}

function toggleStudyTask(index) {
    studyTasks[index].completed = !studyTasks[index].completed;
    renderStudyTasks();
}

function deleteStudyTask(index) {
    studyTasks.splice(index, 1);
    renderStudyTasks();
}

function updatePlannerProgress() {
    const total = studyTasks.length;
    const completed = studyTasks.filter(task => task.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    const text = document.getElementById("plannerProgress");
    const bar = document.getElementById("plannerProgressBar");

    if (text) text.textContent = percentage + "% Completed";
    if (bar) bar.style.width = percentage + "%";
}
// DAILY GOALS SYSTEM

let dailyGoals = [];

function addDailyGoal() {
    const input = document.getElementById("goalInput");
    const goal = input.value.trim();

    if (!goal) {
        alert("Please enter your goal!");
        return;
    }

    dailyGoals.push({
        text: goal,
        completed: false
    });

    input.value = "";
    renderDailyGoals();
}

function renderDailyGoals() {
    const list = document.getElementById("goalList");

    if (!list) return;

    if (dailyGoals.length === 0) {
        list.innerHTML = "<p>No goals added yet.</p>";
    } else {
        list.innerHTML = dailyGoals.map((goal, index) => `
            <div class="planner-task">
                <label>
                    <input type="checkbox"
                        ${goal.completed ? "checked" : ""}
                        onchange="toggleDailyGoal(${index})">
                    ${goal.text}
                </label>

                <button onclick="deleteDailyGoal(${index})">
                    🗑️ Delete
                </button>
            </div>
        `).join("");
    }

    updateGoalProgress();
}

function toggleDailyGoal(index) {
    dailyGoals[index].completed =
        !dailyGoals[index].completed;

    renderDailyGoals();
}

function deleteDailyGoal(index) {
    dailyGoals.splice(index, 1);
    renderDailyGoals();
}

function updateGoalProgress() {
    const total = dailyGoals.length;

    const completed = dailyGoals.filter(
        goal => goal.completed
    ).length;

    const percent = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("goalProgress").textContent =
        percent + "% Completed";

    document.getElementById("goalProgressBar").style.width =
        percent + "%";
}
// REVISION ROOM SYSTEM

let revisionNotes = [];

function addRevisionNote() {
    const subject = document.getElementById("revisionSubject").value.trim();
    const topic = document.getElementById("revisionTopic").value.trim();
    const note = document.getElementById("revisionNote").value.trim();

    if (!subject || !topic || !note) {
        alert("Please fill all revision details!");
        return;
    }

    revisionNotes.push({ subject, topic, note });

    document.getElementById("revisionSubject").value = "";
    document.getElementById("revisionTopic").value = "";
    document.getElementById("revisionNote").value = "";

    renderRevisionNotes();
}

function renderRevisionNotes() {
    const list = document.getElementById("revisionList");

    if (!list) return;

    if (revisionNotes.length === 0) {
        list.innerHTML = "<p>No revision notes added yet.</p>";
        return;
    }

    list.innerHTML = revisionNotes.map((item, index) => `
        <div class="planner-task">
            <h3>📘 ${item.subject} - ${item.topic}</h3>
            <p>${item.note}</p>
            <button onclick="deleteRevisionNote(${index})">
                🗑️ Delete Note
            </button>
        </div>
    `).join("");
}

function deleteRevisionNote(index) {
    revisionNotes.splice(index, 1);
    renderRevisionNotes();
}
// FOCUS ROOM TIMER SYSTEM

let focusSeconds = 25 * 60;
let focusInterval = null;

function updateFocusDisplay() {
    const minutes = Math.floor(focusSeconds / 60);
    const seconds = focusSeconds % 60;

    document.getElementById("focusTimer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function setFocusTime(minutes) {
    clearInterval(focusInterval);
    focusInterval = null;

    focusSeconds = minutes * 60;

    document.getElementById("focusStatus").textContent =
        minutes === 25 ? "Ready to Focus?" : "Break Time!";

    updateFocusDisplay();
}

function startFocusTimer() {
    if (focusInterval !== null) return;

    if (focusSeconds <= 0) return;

    document.getElementById("focusStatus").textContent =
        "🔥 Stay Focused!";

    focusInterval = setInterval(() => {
        focusSeconds--;
        updateFocusDisplay();

        if (focusSeconds <= 0) {
            clearInterval(focusInterval);
            focusInterval = null;

            document.getElementById("focusStatus").textContent =
                "🎉 Session Completed!";
            alert("Great job! Focus session completed!");
        }
    }, 1000);
}

function pauseFocusTimer() {
    clearInterval(focusInterval);
    focusInterval = null;

    document.getElementById("focusStatus").textContent =
        "⏸ Timer Paused";
}

function resetFocusTimer() {
    clearInterval(focusInterval);
    focusInterval = null;

    focusSeconds = 25 * 60;

    document.getElementById("focusStatus").textContent =
        "Ready to Focus?";

    updateFocusDisplay();
}

updateFocusDisplay();
function toggleMobileMenu() {
    document.querySelector(".sidebar").classList.toggle("mobile-open");
    document.querySelector(".sidebar-overlay").classList.toggle("show");
}
