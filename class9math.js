const class9MathChapters = [
  {
    title: "Number Systems",
    notes: ["Natural numbers start from 1.", "Rational numbers can be written as p/q, where q is not zero.", "Irrational numbers cannot be expressed as p/q.", "Real numbers include rational and irrational numbers."],
    questions: ["What are rational numbers?", "Define irrational numbers."],
    quiz: [
      { q: "Which is an irrational number?", o: ["1/2", "0.5", "√2", "4"], a: 2 },
      { q: "The decimal expansion of 1/8 is:", o: ["Non-terminating", "Terminating", "Non-repeating", "Irrational"], a: 1 }
    ]
  },
  {
    title: "Polynomials",
    notes: ["A polynomial is an algebraic expression with non-negative integer powers of variables.", "The highest power is called the degree.", "A zero of a polynomial makes its value zero.", "A linear polynomial has degree one."],
    questions: ["Define a polynomial.", "What is the degree of a polynomial?"],
    quiz: [
      { q: "The degree of 5x³ + 2x + 1 is:", o: ["1", "2", "3", "5"], a: 2 },
      { q: "A polynomial of degree one is called:", o: ["Linear", "Quadratic", "Cubic", "Constant"], a: 0 }
    ]
  },
  {
    title: "Coordinate Geometry",
    notes: ["The Cartesian plane has two perpendicular number lines.", "The horizontal axis is called the x-axis.", "The vertical axis is called the y-axis.", "The origin is (0,0)."],
    questions: ["What is the Cartesian plane?", "What are coordinates?"],
    quiz: [
      { q: "The coordinates of the origin are:", o: ["(1,1)", "(0,0)", "(1,0)", "(0,1)"], a: 1 },
      { q: "The horizontal axis is:", o: ["Y-axis", "Z-axis", "X-axis", "Origin"], a: 2 }
    ]
  },
  {
    title: "Linear Equations in Two Variables",
    notes: ["A linear equation in two variables has the form ax + by + c = 0.", "A solution is an ordered pair satisfying the equation.", "A linear equation in two variables has infinitely many solutions.", "Its graph is a straight line."],
    questions: ["Write the general form of a linear equation in two variables.", "What is a solution of an equation?"],
    quiz: [
      { q: "The graph of a linear equation is:", o: ["Circle", "Straight line", "Triangle", "Curve"], a: 1 },
      { q: "Which is a linear equation?", o: ["x² + 1 = 0", "x + y = 5", "xy = 4", "x³ = 8"], a: 1 }
    ]
  },
  {
    title: "Introduction to Euclid's Geometry",
    notes: ["Euclid was a Greek mathematician.", "Axioms are statements accepted without proof.", "Postulates are basic assumptions in geometry.", "A point has no dimensions."],
    questions: ["Who was Euclid?", "What is an axiom?"],
    quiz: [
      { q: "Euclid was a mathematician from:", o: ["India", "Greece", "China", "Egypt"], a: 1 },
      { q: "A point has:", o: ["Length", "Breadth", "No dimension", "Area"], a: 2 }
    ]
  },
  {
    title: "Lines and Angles",
    notes: ["A complementary pair of angles adds up to 90°.", "A supplementary pair adds up to 180°.", "Vertically opposite angles are equal.", "A linear pair adds up to 180°."],
    questions: ["What are complementary angles?", "State the property of vertically opposite angles."],
    quiz: [
      { q: "The sum of angles in a linear pair is:", o: ["90°", "180°", "270°", "360°"], a: 1 },
      { q: "Vertically opposite angles are:", o: ["Unequal", "Equal", "Complementary", "Always 90°"], a: 1 }
    ]
  },
  {
    title: "Triangles",
    notes: ["The sum of the angles of a triangle is 180°.", "An equilateral triangle has three equal sides.", "An isosceles triangle has two equal sides.", "Congruent triangles have the same shape and size."],
    questions: ["State the angle sum property of a triangle.", "What are congruent triangles?"],
    quiz: [
      { q: "The sum of angles of a triangle is:", o: ["90°", "180°", "270°", "360°"], a: 1 },
      { q: "A triangle with all sides equal is:", o: ["Scalene", "Isosceles", "Equilateral", "Right angled"], a: 2 }
    ]
  },
  {
    title: "Quadrilaterals",
    notes: ["A quadrilateral has four sides.", "The sum of its interior angles is 360°.", "Opposite sides of a parallelogram are equal.", "Diagonals of a rectangle are equal."],
    questions: ["What is a quadrilateral?", "State the angle sum property of a quadrilateral."],
    quiz: [
      { q: "The sum of interior angles of a quadrilateral is:", o: ["180°", "270°", "360°", "90°"], a: 2 },
      { q: "A rectangle has:", o: ["All sides unequal", "Four right angles", "No equal angles", "Three sides"], a: 1 }
    ]
  },
  {
    title: "Circles",
    notes: ["A circle is the set of points at a fixed distance from a centre.", "The fixed distance is called the radius.", "A chord joins two points on a circle.", "The longest chord is the diameter."],
    questions: ["Define radius and diameter.", "What is a chord?"],
    quiz: [
      { q: "The longest chord of a circle is:", o: ["Radius", "Diameter", "Arc", "Sector"], a: 1 },
      { q: "Diameter is equal to:", o: ["Radius", "2 × Radius", "3 × Radius", "Half radius"], a: 1 }
    ]
  },
  {
    title: "Heron's Formula",
    notes: ["Heron's formula finds the area of a triangle using its three sides.", "Semi-perimeter s = (a+b+c)/2.", "Area = √[s(s-a)(s-b)(s-c)]."],
    questions: ["Write Heron's formula.", "What is the semi-perimeter of a triangle?"],
    quiz: [
      { q: "The semi-perimeter is:", o: ["a+b+c", "(a+b+c)/2", "2(a+b+c)", "abc"], a: 1 },
      { q: "Heron's formula is used to find:", o: ["Volume", "Area of triangle", "Perimeter of circle", "Speed"], a: 1 }
    ]
  },
  {
    title: "Surface Areas and Volumes",
    notes: ["Volume measures the space occupied by a solid.", "Surface area measures the area of its outer surface.", "Volume of a cube = side³.", "Volume of a cuboid = length × breadth × height."],
    questions: ["What is volume?", "Write the volume formula of a cuboid."],
    quiz: [
      { q: "Volume of a cube is:", o: ["a²", "a³", "4a", "6a²"], a: 1 },
      { q: "Volume of a cuboid is:", o: ["l+b+h", "l×b×h", "2(lb+bh)", "l×b"], a: 1 }
    ]
  },
  {
    title: "Statistics",
    notes: ["Statistics deals with collection and presentation of data.", "Mean = Sum of observations / Number of observations.", "Median is the middle observation after arranging data.", "Mode is the observation occurring most frequently."],
    questions: ["Define mean.", "What is the mode of a data set?"],
    quiz: [
      { q: "The average of observations is called:", o: ["Mode", "Mean", "Median", "Range"], a: 1 },
      { q: "The most frequent observation is:", o: ["Mean", "Median", "Mode", "Range"], a: 2 }
    ]
  }
];

function openClass9Math() {
  const list = document.getElementById("chapterList");
  const title = document.getElementById("scienceTitle");

  if (!list) {
    alert("Chapter list not found!");
    return;
  }

  if (title) title.textContent = "Class 9 Mathematics";
  list.innerHTML = "";

  class9MathChapters.forEach((chapter, index) => {
    const card = document.createElement("div");
    card.className = "chapter-card";
    card.textContent = "Chapter " + (index + 1) + ": " + chapter.title;
    card.addEventListener("click", () => openClass9MathChapter(index));
    list.appendChild(card);
  });

  showSection("sciencePage");
}

function openClass9MathChapter(index) {
  const chapter = class9MathChapters[index];
  if (!chapter) return;

  const title = document.getElementById("chapterTitle");
  const content = document.getElementById("chapterContent");

  if (!title || !content) {
    alert("Chapter content area not found!");
    return;
  }

  title.textContent = "Class 9 Mathematics - " + chapter.title;

  let html = "<h2>Chapter Notes</h2><ul>";

  chapter.notes.forEach(note => {
    html += "<li>" + note + "</li>";
  });

  html += "</ul><h2>Important Questions</h2><ol>";

  chapter.questions.forEach(question => {
    html += "<li>" + question + "</li>";
  });

  html += "</ol><h2>MCQ Quiz</h2>";

  chapter.quiz.forEach((item, i) => {
    html += "<div class='quiz-question'>";
    html += "<p><b>" + (i + 1) + ". " + item.q + "</b></p>";

    item.o.forEach((option, j) => {
      html += "<button class='quiz-option' onclick='checkClass9MathAnswer(" + i + "," + j + ")'>" + option + "</button>";
    });

    html += "<p id='mathFeedback" + i + "'></p></div>";
  });

  content.innerHTML = html;
  showSection("chapterPage");
}

function checkClass9MathAnswer(questionIndex, selectedOption) {
  const title = document.getElementById("chapterTitle").textContent;
  const chapter = class9MathChapters.find(item => title.includes(item.title));

  if (!chapter) return;

  const question = chapter.quiz[questionIndex];
  const feedback = document.getElementById("mathFeedback" + questionIndex);

  if (selectedOption === question.a) {
    feedback.textContent = "Correct Answer!";
  } else {
    feedback.textContent = "Incorrect. Try again!";
  }
}