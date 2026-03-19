// Protect Dashboard
if(window.location.pathname.includes("dashboard.html")){
    if(sessionStorage.getItem("admin") !== "true"){
        window.location.href = "login.html";
    }
}

// Logout
function logout(){
    sessionStorage.removeItem("admin");
    window.location.href = "login.html";
}

let allMessages = [];

// Show Dashboard
function showDashboard(){
    document.getElementById("pageTitle").innerText = "Dashboard";

    document.getElementById("content").innerHTML = `
        <div class="cards">
            <div class="card">
                <h3>Total Messages</h3>
                <p>${allMessages.length}</p>
            </div>
            <div class="card">
                <h3>System Status</h3>
                <p>Online</p>
            </div>
        </div>
    `;
}

// Show Messages
function showMessages(){
    document.getElementById("pageTitle").innerText = "Messages";

    fetch("http://localhost:3000/admin/messages")
    .then(res => res.json())
    .then(data => {
        allMessages = data;
        renderTable(data);
    })
    .catch(() => alert("Server not running"));
}

function renderTable(data){
    let table = `
        <table>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Action</th>
            </tr>
    `;

    data.forEach((m, index) => {
        table += `
            <tr>
                <td>${m.name}</td>
                <td>${m.email}</td>
                <td>${m.message}</td>
                <td>
                    <button class="delete-btn" onclick="deleteRow(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    table += `</table>`;

    document.getElementById("content").innerHTML = table;
}

// Delete (Frontend Only)
function deleteRow(index){
    allMessages.splice(index, 1);
    renderTable(allMessages);
}

// Search Messages
function searchMessages(){
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = allMessages.filter(m =>
        m.name.toLowerCase().includes(search) ||
        m.email.toLowerCase().includes(search) ||
        m.message.toLowerCase().includes(search)
    );

    renderTable(filtered);
}
