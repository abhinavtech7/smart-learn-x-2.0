const class10MathData = [
    {
        title: "Real Numbers",
        notes: [
            "Real numbers include rational and irrational numbers.",
            "Every composite number can be expressed as a product of prime numbers.",
            "The Fundamental Theorem of Arithmetic gives a unique prime factorisation.",
            "HCF is the highest common factor of two numbers.",
            "LCM is the smallest common multiple of two numbers.",
            "For two positive integers a and b: HCF × LCM = a × b."
        ],
        questions: [
            {
                q: "What are real numbers?",
                a: "Real numbers include both rational and irrational numbers."
            },
            {
                q: "State the Fundamental Theorem of Arithmetic.",
                a: "Every composite number can be expressed as a product of primes uniquely, apart from the order of the factors."
            },
            {
                q: "Find the HCF of 12 and 18.",
                a: "The HCF is 6."
            }
        ],
        mcqs: [
            {
                q: "Which of these is irrational?",
                options: ["2", "3/4", "√2", "0.5"],
                answer: 2
            },
            {
                q: "The HCF of 12 and 18 is:",
                options: ["2", "3", "6", "9"],
                answer: 2
            },
            {
                q: "Which is a prime number?",
                options: ["9", "15", "17", "21"],
                answer: 2
            }
        ]
    },
    {
        title: "Polynomials",
        notes: [
            "A polynomial is an algebraic expression with variables and coefficients.",
            "The highest power of the variable is called its degree.",
            "A linear polynomial has degree 1.",
            "A quadratic polynomial has degree 2.",
            "A cubic polynomial has degree 3.",
            "The zero of a polynomial is the value that makes the polynomial equal to zero.",
            "For ax² + bx + c, the sum of zeroes is -b/a and the product is c/a."
        ],
        questions: [
            {
                q: "What is a polynomial?",
                a: "A polynomial is an algebraic expression with variables, coefficients and non-negative integer powers."
            },
            {
                q: "Find the degree of 3x² + 5x + 2.",
                a: "The degree is 2."
            },
            {
                q: "What are zeroes of a polynomial?",
                a: "Values of the variable for which the polynomial becomes zero are called its zeroes."
            }
        ],
        mcqs: [
            {
                q: "What is the degree of 5x³ + 2x² + 1?",
                options: ["1", "2", "3", "5"],
                answer: 2
            },
            {
                q: "A polynomial of degree 2 is called:",
                options: ["Linear", "Quadratic", "Cubic", "Constant"],
                answer: 1
            },
            {
                q: "The zero of p(x) = x - 5 is:",
                options: ["0", "2", "5", "-5"],
                answer: 2
            }
        ]
    }
];

function openClass10Math() {
    const title = document.getElementById("scienceTitle");
    const list = document.getElementById("chapterList");

    if (!list) {
        alert("Chapter list element not found!");
        return;
    }

    if (title) {
        title.textContent = "Class 10 Mathematics Chapters";
    }

    list.innerHTML = "";

    class10MathData.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        const heading = document.createElement("h3");
        heading.textContent = "Chapter " + (index + 1);

        const name = document.createElement("p");
        name.textContent = chapter.title;

        const action = document.createElement("b");
        action.textContent = "Open Chapter →";

        card.append(heading, name, action);

        card.addEventListener("click", function() {
            openClass10MathChapter(index);
        });

        list.appendChild(card);
    });

    showSection("sciencePage");
}

function openClass10MathChapter(index) {
    const chapter = class10MathData[index];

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

    // QUIZ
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
            radio.name = "math10Question" + i;
            radio.value = j;

            radio.addEventListener("change", function() {
                selectedAnswers[i] = j;
            });

            label.append(radio, document.createTextNode(" " + option));
            quizBox.appendChild(label);
        });
    });

    const result = document.createElement("p");
    const submit = document.createElement("button");
    submit.textContent = "Submit Quiz";

    submit.addEventListener("click", function() {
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

        result.textContent = "Your Score: " + score + " / " + chapter.mcqs.length;
        submit.disabled = true;
    });

    quizBox.append(submit, result);
    content.appendChild(quizBox);

    showSection("chapterPage");
}