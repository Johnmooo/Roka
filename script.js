
function checkPassword() {
    const correctPassword = "172272"; // 🔑 غير الباسورد
    const inputPassword = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (inputPassword === correctPassword) {
        window.location.href = "home.html"; // ➜ الانتقال للصفحة التانية
    } else {
        message.style.color = "red";
        message.textContent = "✖ You're not (ROKA)✖";
    }
}


// /* Typing effect */
// const textElement = document.getElementById("text");
// if (textElement) {
//     const text = "I Love You 💖";
//     let i = 0;

//     function type() {
//         if (i < text.length) {
//             textElement.innerHTML += text.charAt(i);
//             i++;
//             setTimeout(type, 120);
//         }
//     }
//     type();
// }

        

