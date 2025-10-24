// 应用列表
const apps = [
  {
    name: "Quiz Game",
    url: "https://quiz-game-navy-eight.vercel.app/",
    img: "img/quiz.png"
  },
  {
    name: "ToDo List",
    url: "https://todo-list-nu-rosy-50.vercel.app/",
    img: "img/todo.png"
  },
  {
    name: "Form Register",
    url: "https://web-learning-eight.vercel.app/",
    img: "img/form.png"
  },
  {
    name: "Password Generator",
    url: "https://password-generator-nu-jet.vercel.app/",
    img: "img/password.png"
  },
  {
    name: "The Meal DB API",
    url: "https://the-meal-db-api.vercel.app/",
    img: "img/menu.png"
  }
];

// 生成卡片
const container = document.getElementById("appContainer");

apps.forEach(app => {
  const card = document.createElement("div");
  card.classList.add("card");

  // 图片（如果目标站没有 icon.png，可改为本地截图路径）
  const img = document.createElement("img");
  img.src = app.img;
  img.alt = app.name;

  // 名称
  const title = document.createElement("div");
  title.classList.add("card-title");
  title.textContent = app.name;

  // 点击跳转
  card.addEventListener("click", () => {
    window.open(app.url, "_blank");
  });

  card.appendChild(img);
  card.appendChild(title);
  container.appendChild(card);
});
