document.getElementById("submit").onclick = function(){
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;
let message = document.getElementById("message");

    if (user === "nhomweb01" && pass === "nhomweb01_az") {
        message.style.color = "lightgreen";
        message.textContent = "Đăng nhập thành công!";
        console.log("Đăng nhập thành công!");
        window.location.href = "dashboard.html";
    } else {
        message.style.color = "red";
        message.textContent = "Sai tài khoản hoặc mật khẩu!";
        console.log("Sai tài khoản hoặc mật khẩu!");
    }
};
