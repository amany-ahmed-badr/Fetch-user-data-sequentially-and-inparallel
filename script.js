const userIdInput = document.getElementById("user-id");
const timer = document.getElementById("timer");
const userDataDiv = document.getElementById("user-data");
const postsDiv = document.getElementById("posts-container");

async function fetchStepByStep() {
    const id = userIdInput.value;
    const startTime = performance.now();
    timer.innerText = "Fetching Sequentially...";

    try {
        const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const user = await userRes.json();

        const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
        const posts = await postRes.json();

        const endTime = performance.now();
        renderOutput(user, posts, endTime - startTime, "Sequential");
    } catch (err) {
        console.error(err);
    }
}

async function fetchAllAtOnce() {
    const id = userIdInput.value;
    const startTime = performance.now();
    timer.innerText = "Fetching in Parallel...";

    try {
        const [uResponse, pResponse] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
        ]);

        const user = await uResponse.json();
        const posts = await pResponse.json();

        const endTime = performance.now();
        renderOutput(user, posts, endTime - startTime, "Parallel");
    } catch (err) {
        console.error(err);
    }
}

function renderOutput(user, posts, duration, type) {
    timer.innerText = `${type} Result: ${duration.toFixed(2)}ms`;

    userDataDiv.innerHTML = `
        <div class="info-box"><span>Name</span>${user.name}</div>
        <div class="info-box"><span>Email</span>${user.email}</div>
        <div class="info-box"><span>City</span>${user.address.city}</div>
        <div class="info-box"><span>Company</span>${user.company.name}</div>
    `;

    postsDiv.innerHTML = posts.map((p) => `
        <div class="post-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <h2>${p.title}</h2>
                <span style="background: #00e5e5; color: #000; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: bold; white-space: nowrap; margin-left: 10px;">
                    Post #${p.id}
                </span>
            </div>
            <p>${p.body}</p>
        </div>
    `).join("");
}

document.getElementById("seq-btn").onclick = fetchStepByStep;
document.getElementById("par-btn").onclick = fetchAllAtOnce;