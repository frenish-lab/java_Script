let from = document.getElementById("form")

console.log(form);

form.addEventListener("submit", (even) => {
    even.preventDefault();
    let name = document.getElementById("name").value
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    let c_pas = document.getElementById("c_password").value

    let user = { "name": name, "email": email, "password": password }
    console.log(user);
    console.log("data send to server");
    
    form.reset();

}
);
