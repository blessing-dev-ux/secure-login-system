const showBtn = document.querySelector(".show-btn");
const password = document.querySelector("#password");

showBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        showBtn.textContent = "Hide Password";
    } else {
        password.type = "password";
        showBtn.textContent = "Show Password";
    }
});