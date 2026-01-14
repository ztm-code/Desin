const reads = document.querySelectorAll(".read");
reads.forEach(read => {
    const icon = read.querySelector("i");

    icon.addEventListener("click", () => {
        read.classList.toggle("active");
    });
});

document.getElementById("aboutbtn").addEventListener("click", () => {
    window.location.href = "about.html";
})
document.getElementById("servicesbtn").addEventListener("click", () => {
    window.location.href = "services.html";
})
document.getElementById("projectsbtn").addEventListener("click", () => {
    window.location.href = "project.html";
})

document.getElementById("faqbtn").addEventListener("click", () => {
    window.location.href = "asked.html";
})

function cleardata() {
    name.value = "";
    email.value = "";
    phone.value = "";
    message.value = "";
};



const form = document.getElementById("myForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;
if (name === "" || email === "" || phone === "") {
    alert("Please fill all fields");
    return;
  }else {

  const userData = {
    name: name,
    email: email,
    phone: phone,
    message: message
  };
  localStorage.setItem("userData", JSON.stringify(userData));

  alert("Data saved in LocalStorage");
}
    cleardata();
});













































