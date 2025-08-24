const lessons = [
  {
    title: "Introduction to Predictive Modeling",
    video: "../../image/HTML_Introduct.mp4",
  },
  {
    title: "Types of Predictive Models",
    video: "../../image/Editors.mp4",
  },
  {
    title: " Data Preparation for Modeling",
    video: "../../image/Elements.mp4",
  },
  {
    title: "Model Evaluation Metrics",
    video: "../../image/Attributes.mp4",
  },
  {
    title: "Tools for Predictive Modeling",
    video: "../../image/Headings.mp4",
  },
  {
    title: "Building a Simple Model",
    video: "../../image/Paragraphs.mp4",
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
