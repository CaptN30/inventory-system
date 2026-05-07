
async function hashPassword(password) {

    const msgBuffer =
        new TextEncoder().encode(password);

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            msgBuffer
        );

    const hashArray =
        Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(b =>
            b.toString(16).padStart(2, "0")
        )
        .join("");
}

async function login() {

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    let user =
        JSON.parse(localStorage.getItem("user"));

    if(!user) {

        const hashed =
            await hashPassword("admin");

        localStorage.setItem(
            "user",
            JSON.stringify({
                username: "admin",
                password: hashed
            })
        );

        user =
            JSON.parse(localStorage.getItem("user"));
    }

    const hashedInput =
        await hashPassword(password);

    if(
        username === user.username &&
        hashedInput === user.password
    ) {

        sessionStorage.setItem(
            "loggedIn",
            true
        );

        window.location.href =
            "dashboard.html";

    } else {

        document.getElementById("error")
            .innerText =
            "Invalid username or password";
    }
}

function logout() {

    sessionStorage.clear();

    window.location.href =
        "login.html";
}