function login(username, password) {
    if (username === "admin" && password === "1234") {
        console.log("Login Successful");
    } else {
        console.log("Invalid Credentials");
    }
}

login("admin", "1234");