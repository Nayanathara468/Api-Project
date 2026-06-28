function getUsers() {

    const loading = document.getElementById("loading");
    const usersDiv = document.getElementById("users");

    loading.innerText = "Loading...";
    usersDiv.innerHTML = "";

    setTimeout(() => {

        loading.innerText = "";

        usersDiv.innerHTML = `

        <div class="card">
            <h3>Rahul Kumar</h3>
            <p>Email: rahul@gmail.com</p>
            <p>Phone: 9876543210</p>
        </div>

        <div class="card">
            <h3>Priya Sharma</h3>
            <p>Email: priya@gmail.com</p>
            <p>Phone: 9876543211</p>
        </div>

        <div class="card">
            <h3>Arjun Reddy</h3>
            <p>Email: arjun@gmail.com</p>
            <p>Phone: 9876543212</p>
        </div>

        <div class="card">
            <h3>Ananya Rao</h3>
            <p>Email: ananya@gmail.com</p>
            <p>Phone: 9876543213</p>
        </div>

        <div class="card">
            <h3>Vikram Singh</h3>
            <p>Email: vikram@gmail.com</p>
            <p>Phone: 9876543214</p>
        </div>

        `;
    }, 1000);
}