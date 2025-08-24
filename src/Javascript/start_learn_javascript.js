const lessons = [
  {
    title: " Introduction to JavaScript",
    video: "../../image/Introduction_to_JavaScript.mp4",
  },
  {
    title: "JavaScript Where to?",
    video: "../../image/JavaScript_Where_to.mp4",
  },
  {
    title: "JavaScript Output",
    video: "../../image/JavaScript_Output .mp4",
  },
  {
    title: "JavaScript Statements",
    video: "../../image/JavaScript_Statements.mp4",
  },
  {
    title: "JavaScript Syntax",
    video: "../../image/JavaScript_Syntax.mp4",
  },
  {
    title: " JavaScript Comments",
    video: "../../image/JavaScript_Comments.mp4",
  },
];

let currentLesson = 0;

function changeLesson(index) {
  currentLesson = index;
  const lesson = lessons[index];

  document.getElementById("lesson-title").textContent = lesson.title;
  const video = document.getElementById("lesson-video");
  video.querySelector("source").src = lesson.video;
  video.load();

  // Autoplay after loading (works on user interaction like tap/click)
  video.play().catch((err) => {
    console.warn("Autoplay blocked by browser:", err);
  });

  // Update active class
  const listItems = document.querySelectorAll("#lesson-list li");
  listItems.forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  // Update progress
  const progress = ((index + 1) / lessons.length) * 100;
  document.getElementById("progress-bar").style.width = `${progress}%`;
  document.getElementById("progress-text").textContent = `Lesson ${
    index + 1
  } of ${lessons.length}`;
}

function nextLesson() {
  if (currentLesson < lessons.length - 1) {
    changeLesson(currentLesson + 1);
  } else {
    alert("You’ve completed all lessons!");
  }
}
