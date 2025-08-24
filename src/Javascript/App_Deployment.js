const lessons = [
  {
    title: "Introduction to App Deployments",
    video: "../../image/Introduction_to_CSS.mp4",
  },
  {
    title: "Web Hosting & Domain Setup",
    video: "../../image/CSS_Syntax.mp4",
  },
  {
    title: "Deploying to iOS & Android",
    video: "../../image/CSS_Simple_Selectors.mp4",
  },
  {
    title: "CI/CD Pipelines",
    video: "../../image/CSS_How_to_add_CSS_to_HTML.mp4",
  },
  {
    title: "Environment Configuration",
    video: "../../image/CSS_Comments.mp4",
  },
  {
    title: "Monitoring & Error Tracking",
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
