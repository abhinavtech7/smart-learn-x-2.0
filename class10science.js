const class10ScienceData = [
    {
        title: "Chemical Reactions and Equations",
        notes: [
            "A chemical reaction is a process in which new substances are formed.",
            "Reactants are the substances that take part in a chemical reaction.",
            "Products are the new substances formed.",
            "A balanced chemical equation has an equal number of atoms on both sides.",
            "Oxidation is the gain of oxygen or loss of hydrogen.",
            "Reduction is the loss of oxygen or gain of hydrogen."
        ],
        questions: [
            {
                q: "What is a chemical reaction?",
                a: "A process in which one or more new substances are formed."
            },
            {
                q: "Why should a chemical equation be balanced?",
                a: "To obey the law of conservation of mass."
            }
        ],
        mcqs: [
            {
                q: "Which law is followed while balancing a chemical equation?",
                options: ["Law of gravitation", "Law of conservation of mass", "Newton's law", "Ohm's law"],
                answer: 1
            },
            {
                q: "What is formed in a chemical reaction?",
                options: ["Only atoms", "New substances", "Only heat", "Only water"],
                answer: 1
            }
        ]
    },
    {
        title: "Acids, Bases and Salts",
        notes: [
            "Acids produce H+ ions in aqueous solutions.",
            "Bases produce OH- ions in aqueous solutions.",
            "Litmus is a natural indicator.",
            "Acids turn blue litmus red.",
            "Bases turn red litmus blue.",
            "The pH scale generally ranges from 0 to 14.",
            "A neutral solution has pH 7 at room temperature."
        ],
        questions: [
            {
                q: "What is an indicator?",
                a: "A substance that shows whether a solution is acidic or basic."
            },
            {
                q: "What is the pH of a neutral solution?",
                a: "7 at room temperature."
            }
        ],
        mcqs: [
            {
                q: "Which of these is a natural indicator?",
                options: ["Litmus", "Plastic", "Sugar", "Salt"],
                answer: 0
            },
            {
                q: "What is the pH of a neutral solution?",
                options: ["1", "5", "7", "14"],
                answer: 2
            }
        ]
    },
    {
        title: "Metals and Non-metals",
        notes: [
            "Metals are generally lustrous and good conductors of heat and electricity.",
            "Non-metals are generally poor conductors.",
            "Metals are generally malleable and ductile.",
            "Ionic compounds are formed by transfer of electrons.",
            "Most metals react with acids to produce hydrogen gas."
        ],
        questions: [
            {
                q: "What is malleability?",
                a: "The ability of a material to be beaten into thin sheets."
            },
            {
                q: "What is an ionic bond?",
                a: "A bond formed by the transfer of electrons."
            }
        ],
        mcqs: [
            {
                q: "Which metal is liquid at room temperature?",
                options: ["Iron", "Copper", "Mercury", "Aluminium"],
                answer: 2
            },
            {
                q: "Which gas is generally produced when metals react with dilute acids?",
                options: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon dioxide"],
                answer: 1
            }
        ]
    }
];

// OPEN CLASS 10 SCIENCE
function openClass10Science() {
    const title = document.getElementById("scienceTitle");
    const list = document.getElementById("chapterList");

    if (!title || !list) {
        alert("Science page elements not found!");
        return;
    }

    title.textContent = "Class 10 Science Chapters";
    list.innerHTML = "";

    class10ScienceData.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        card.innerHTML =
            "<h3>Chapter " + (index + 1) + "</h3>" +
            "<p>" + chapter.title + "</p>" +
            "<b>Open Chapter →</b>";

        card.addEventListener("click", function () {
            openClass10Chapter(index);
        });

        list.appendChild(card);
    });

    showSection("sciencePage");
}

// OPEN CLASS 10 SCIENCE CHAPTER
function openClass10Chapter(index) {
    const chapter = class10ScienceData[index];

    if (!chapter) return;

    const title = document.getElementById("chapterTitle");
    const content = document.getElementById("chapterContent");

    if (!title || !content) return;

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
        q.textContent = (i + 1) + ". " + item.q;

        const a = document.createElement("p");
        a.textContent = "Answer: " + item.a;

        questionsBox.append(q, a);
    });

    content.appendChild(questionsBox);

    // MCQ QUIZ
    const quizBox = document.createElement("div");
    quizBox.className = "content-card";

    const quizTitle = document.createElement("h2");
    quizTitle.textContent = "🎯 MCQ Quiz";
    quizBox.appendChild(quizTitle);

    let score = 0;
    let attempted = 0;

    const scoreLine = document.createElement("h3");
    scoreLine.textContent = "Score: 0 / " + chapter.mcqs.length;
    quizBox.appendChild(scoreLine);

    chapter.mcqs.forEach((mcq, index) => {
        const questionBox = document.createElement("div");
        questionBox.className = "mcq-box";

        const q = document.createElement("h3");
        q.textContent = (index + 1) + ". " + mcq.q;
        questionBox.appendChild(q);

        const feedback = document.createElement("p");

        mcq.options.forEach((option, optionIndex) => {
            const button = document.createElement("button");
            button.className = "mcq-option";
            button.textContent =
                String.fromCharCode(65 + optionIndex) + ". " + option;

            button.addEventListener("click", function () {
                if (questionBox.dataset.answered === "yes") return;

                questionBox.dataset.answered = "yes";
                attempted++;

                if (optionIndex === mcq.answer) {
                    score++;
                    feedback.textContent = "✅ Correct Answer!";
                } else {
                    feedback.textContent =
                        "❌ Correct Answer: " + mcq.options[mcq.answer];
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
        quizBox.appendChild(questionBox);
    });

    content.appendChild(quizBox);

    showSection("chapterPage");
}