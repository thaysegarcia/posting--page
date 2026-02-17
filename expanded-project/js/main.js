import { PacoteBuscador } from "./buscador.js";


const searchBar = document.querySelector("#search-bar");
const myPosts = document.querySelector("#my-posts");
const postTitle = document.querySelector("#post-title")
const postText = document.querySelector("#post-text");
const modal = document.querySelector("#modal");
const toggleButton = document.querySelector("#toggle-button");

/* Local temporay storage for posts */
let localPosts = [];

/* New post actions buttons */
const cancelButton = document.querySelector("#cancel");
const submitButton = document.querySelector("#submit");

const API = new PacoteBuscador("https://jsonplaceholder.typicode.com");


const toggleModal = () => {
    modal.classList.toggle("show");
    toggleButton.classList.toggle("hidden");
}

const clearForm = () => {
    postTitle.value = "";
    postText.value = "";
}

const handleForm = () => {
    toggleModal();
    clearForm();
}

const renderPosts = (query = "") => {
   
    const defaultQuery = query.trim().toLowerCase();
    myPosts.innerHTML="";

    API.get("/posts").then(posts => {
        localPosts = posts;

        posts
        .filter(post => {
            return post.title.toLowerCase().includes(defaultQuery) && (post.userId === 1);
        })
        .forEach(post => {
            console.log(post)
            myPosts.insertAdjacentHTML("beforeend", 
                `
                <li class="post-card" id="${post.id}">
                    <div class="post-content">
                        <h2>${post.title}</h2>
                        <p>${post.body}</p>
                    </div>
                    <div class="post-info">
                        <p>May 25</p>
                        <div class="post-actions">
                            <button class="card-button edit">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-pen-icon lucide-square-pen"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>
                            </button>
                            
                            <button class="card-button delete">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-icon lucide-trash"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                            </button>
                        </div>
                    </div>
                </li>
                `
            )
        })
    });
}

searchBar.addEventListener("keyup", event => {
    renderPosts(event.currentTarget.value);
})

const init = () => {
    toggleButton.addEventListener("click", toggleModal);

    submitButton.addEventListener("click", event => {
        event.preventDefault();
        if (postText.value && postTitle.value) {
            const data = {
                title: postTitle.value,
                body: postText.value,
                userId: 1
            };
            
            API.post("/posts", data)
            .then(post => {
                console.log(post);
                handleForm();
                renderPosts();
            }).catch(error => {
                console.log(error);
            })
        } else {
            alert("Please fill in both the title and the text before submitting.");
        }
        
    });
    
    cancelButton.addEventListener("click", event => {
        event.preventDefault();
        handleForm();
    });

    myPosts.addEventListener("click", event => {
        const editButton = event.target.closest(".edit");
        const deleteButton = event.target.closest(".delete");
        const selectedPost = localPosts.find(post => post.id == event.target.closest(".post-card").id);
        
        
        if (editButton) {
            console.log(selectedPost);
            toggleModal();
            postTitle.value = selectedPost.title;
            postText.value = selectedPost.body;
        }

        if (deleteButton) {
            const data = {
                title: selectedPost.title,
                body: selectedPost.body,
                userId: selectedPost.userIdid
            };
            API.delete("/posts", data)
            .then(() => alert("Post deleted"));
        }
    });
    
    renderPosts();

}

init();