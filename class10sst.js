const class10SSTData = [
    {
        subject: "History",
        title: "The Rise of Nationalism in Europe",
        notes: [
            "Nationalism is a feeling of unity and common identity among people.",
            "The French Revolution of 1789 helped spread the ideas of liberty and equality.",
            "Napoleon introduced many administrative reforms in Europe.",
            "The Congress of Vienna was held in 1815.",
            "Giuseppe Mazzini played an important role in spreading nationalism in Italy.",
            "Germany was unified in 1871 under the leadership of Otto von Bismarck.",
            "Italy was unified through the efforts of leaders like Cavour and Garibaldi."
        ],
        questions: [
            {
                q: "What is nationalism?",
                a: "Nationalism is a feeling of unity and shared identity among people belonging to a nation."
            },
            {
                q: "When was the Congress of Vienna held?",
                a: "The Congress of Vienna was held in 1815."
            },
            {
                q: "Who played an important role in the unification of Germany?",
                a: "Otto von Bismarck played an important role in German unification."
            }
        ],
        mcqs: [
            {
                q: "When did the French Revolution begin?",
                options: ["1776", "1789", "1815", "1871"],
                answer: 1
            },
            {
                q: "Who was known as the architect of German unification?",
                options: ["Mazzini", "Garibaldi", "Bismarck", "Napoleon"],
                answer: 2
            },
            {
                q: "The Congress of Vienna was held in:",
                options: ["1815", "1830", "1848", "1871"],
                answer: 0
            }
        ]
    },

    {
        subject: "Geography",
        title: "Resources and Development",
        notes: [
            "Everything available in our environment that can satisfy human needs is called a resource.",
            "Resources are classified into natural, human-made and human resources.",
            "Natural resources can be renewable or non-renewable.",
            "Resource planning is important for sustainable development.",
            "Land is an important natural resource.",
            "Soil is formed through the process of weathering.",
            "Soil conservation helps prevent soil erosion.",
            "Sustainable development means using resources carefully for future generations."
        ],
        questions: [
            {
                q: "What is a resource?",
                a: "A resource is anything available in the environment that can satisfy human needs."
            },
            {
                q: "What is sustainable development?",
                a: "It means meeting present needs without compromising the ability of future generations to meet their needs."
            },
            {
                q: "What is soil erosion?",
                a: "Soil erosion is the removal of the top fertile layer of soil by agents such as water and wind."
            }
        ],
        mcqs: [
            {
                q: "Which is a renewable resource?",
                options: ["Coal", "Petroleum", "Solar energy", "Natural gas"],
                answer: 2
            },
            {
                q: "Which of these is a human-made resource?",
                options: ["River", "Road", "Forest", "Mountain"],
                answer: 1
            },
            {
                q: "The removal of the topsoil is called:",
                options: ["Weathering", "Soil erosion", "Afforestation", "Irrigation"],
                answer: 1
            }
        ]
    },

    {
        subject: "Political Science",
        title: "Power-sharing",
        notes: [
            "Power-sharing means distributing power among different organs and levels of government.",
            "It helps reduce conflicts among different social groups.",
            "Belgium adopted a power-sharing arrangement among its communities.",
            "Sri Lanka followed majoritarian policies after independence.",
            "Horizontal power-sharing is among the legislature, executive and judiciary.",
            "Vertical power-sharing is among different levels of government.",
            "Power-sharing is an important feature of democracy."
        ],
        questions: [
            {
                q: "What is power-sharing?",
                a: "Power-sharing is the distribution of power among different organs, levels and groups in society."
            },
            {
                q: "Name the three organs of government.",
                a: "The legislature, executive and judiciary."
            },
            {
                q: "Why is power-sharing important?",
                a: "It reduces social conflict, promotes political stability and strengthens democracy."
            }
        ],
        mcqs: [
            {
                q: "Which country is an example of successful power-sharing?",
                options: ["Belgium", "Sri Lanka", "Nepal", "China"],
                answer: 0
            },
            {
                q: "Horizontal power-sharing takes place among:",
                options: [
                    "Different countries",
                    "Different organs of government",
                    "Different villages",
                    "Different political parties only"
                ],
                answer: 1
            },
            {
                q: "Power-sharing is a feature of:",
                options: ["Dictatorship", "Monarchy", "Democracy", "Colonialism"],
                answer: 2
            }
        ]
    },

    {
        subject: "Economics",
        title: "Development",
        notes: [
            "Development means improvement in the quality of life.",
            "Different people can have different development goals.",
            "Income is an important measure of development, but it is not the only measure.",
            "Per capita income is calculated by dividing total income by total population.",
            "Public facilities such as schools and hospitals improve people's lives.",
            "Human development includes health, education and income.",
            "Sustainable development protects resources for future generations."
        ],
        questions: [
            {
                q: "What is development?",
                a: "Development means improvement in people's quality of life and well-being."
            },
            {
                q: "What is per capita income?",
                a: "Per capita income is the average income of a person, calculated by dividing total income by total population."
            },
            {
                q: "Why is income not the only measure of development?",
                a: "Because health, education, equality, security and public facilities are also important."
            }
        ],
        mcqs: [
            {
                q: "Per capita income is calculated by:",
                options: [
                    "Total income × Population",
                    "Total income ÷ Population",
                    "Population ÷ Total income",
                    "Total income + Population"
                ],
                answer: 1
            },
            {
                q: "Which is a public facility?",
                options: ["Private car", "Hospital", "Personal mobile", "Television"],
                answer: 1
            },
            {
                q: "Which organisation publishes the Human Development Report?",
                options: ["UNDP", "WHO", "WTO", "UNESCO"],
                answer: 0
            }
        ]
    }
];

function openClass10SST() {
    const title = document.getElementById("scienceTitle");
    const list = document.getElementById("chapterList");

    if (!list) {
        alert("Chapter list element not found!");
        return;
    }

    if (title) {
        title.textContent = "Class 10 Social Science";
    }

    list.innerHTML = "";

    class10SSTData.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        const subject = document.createElement("p");
        subject.textContent = chapter.subject;

        const heading = document.createElement("h3");
        heading.textContent = "Chapter " + (index + 1);

        const name = document.createElement("p");
        name.textContent = chapter.title;

        const action = document.createElement("b");
        action.textContent = "Open Chapter →";

        card.append(subject, heading, name, action);

        card.addEventListener("click", () => {
            openClass10SSTChapter(index);
        });

        list.appendChild(card);
    });

    showSection("sciencePage");
}

function openClass10SSTChapter(index) {
    const chapter = class10SSTData[index];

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

    // QUESTIONS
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
            radio.name = "class10sstQuestion" + i;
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

function openSSTForClass() {
    if (currentClass === 10) {
        openClass10SST();
        return;
    }

    if (currentClass === 9) {
        if (typeof openClass9SocialScience === "function") {
            openClass9SocialScience();
        } else {
            comingSoon("Class 9 Social Science");
        }
    }
}