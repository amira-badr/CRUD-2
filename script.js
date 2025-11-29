let articles = [];
let editIndex = -1;

// فتح المودال للإضافة
function openAddModal() {
  editIndex = -1;
  document.getElementById("modalTitle").innerText = "Add Article";
  document.getElementById("title").value = "";
  document.getElementById("body").value = "";
}

// حفظ (إضافة + تعديل)
function saveArticle() {
  let title = document.getElementById("title").value;
  let body = document.getElementById("body").value;

  if (title.trim() === "" || body.trim() === "") {
    alert("Please enter all fields.");
    return;
  }

  if (editIndex === -1) {
    // إضافة
    articles.push({ title, body });
  } else {
    // تعديل
    articles[editIndex] = { title, body };
  }

  showArticles();

  // غلق المودال
  document.querySelector(".btn-close").click();
}

// عرض (Read)
function showArticles() {
  let table = document.getElementById("articlesTable");
  table.innerHTML = "";

  articles.forEach((item, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.title}</td>
        <td>${item.body}</td>
        <td>
          <button class="btn btn-warning btn-sm" 
                  data-bs-toggle="modal" 
                  data-bs-target="#articleModal"
                  onclick="editArticle(${index})">
            Edit
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteArticle(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// فتح المودال للتعديل
function editArticle(index) {
  editIndex = index;
  document.getElementById("modalTitle").innerText = "Edit Article";
  document.getElementById("title").value = articles[index].title;
  document.getElementById("body").value = articles[index].body;
}

// حذف
function deleteArticle(index) {
  articles.splice(index, 1);
  showArticles();
}
