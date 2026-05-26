function checkCode() {
  const code = document.getElementById("codeInput").value;
  const msg = document.getElementById("codeMsg");
  const box = document.getElementById("signupBox");

  if (code === "ARMY112") {
    msg.innerText = "ACCESS GRANTED";
    msg.style.color = "lightgreen";
    box.classList.remove("hidden");
  } else {
    msg.innerText = "INVALID CODE";
    msg.style.color = "red";
    box.classList.add("hidden");
  }
}

function signup() {
  const email = document.getElementById("email").value;

  if (email) {
    alert("You're on the drop list.");
    localStorage.setItem("drop_email", email);
  }
}