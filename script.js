const postForm = document.getElementById("postForm");
const containerPost = document.getElementById("containerPost");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const postIdInput = document.getElementById("postId");
const formTitle = document.getElementById("formTitle");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function renderPosts() {
  containerPost.innerHTML = "";

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.className =
      "bg-white border-2 rounded border-blue-500 p-4";

    article.innerHTML = `
      <h1 class="font-bold text-xl text-blue-500">${post.title}</h1>
      <p class="text-sm text-blue-800">${post.description}</p>

      <div class="flex gap-2 mt-3">
        <button data-id="${post.id}" class="editBtn bg-yellow-400 px-4 py-1 rounded text-white text-sm">
          Edit
        </button>

        <button data-id="${post.id}" class="deleteBtn bg-red-500 px-4 py-1 rounded text-white text-sm">
          Delete
        </button>
      </div>
    `;

    containerPost.appendChild(article);
  });

  localStorage.setItem("posts", JSON.stringify(posts));
}

// submit 
postForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value;
  const description = descInput.value;
  const id = postIdInput.value;

  if (id) {
// update
    posts = posts.map((post) =>
      post.id == id
        ? { id: Number(id), title, description }
        : post
    );
  } else {
    const newPost = {
      id: Date.now(),
      title,
      description,
    };

    posts.push(newPost);
  }

  resetForm();
  renderPosts();
});

containerPost.addEventListener("click", function (e) {
  const id = e.target.dataset.id;

  if (e.target.classList.contains("editBtn")) {
    const post = posts.find((item) => item.id == id);

    titleInput.value = post.title;
    descInput.value = post.description;
    postIdInput.value = post.id;

    formTitle.textContent = "Edit Post";
  }

  if (e.target.classList.contains("deleteBtn")) {

    posts = posts.filter((post) => post.id != id);
    renderPosts();
  }
});

function resetForm() {
  postForm.reset();
  postIdInput.value = "";
  formTitle.textContent = "Tambah Post";
}


renderPosts();