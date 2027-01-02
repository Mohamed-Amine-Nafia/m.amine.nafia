const menuBtn = document.getElementById("menu");
const hideNavbar = document.getElementById("hide-navbar");
const mobileNavbar = document.getElementById("mobile-navbar");

const videoPlay = document.querySelector(".play-btn");

const services = document.querySelectorAll(".service");

// const modeSwith = document.getElementById("mode-switch");
// const modeSwithDesktop = document.getElementById("mode-switch-desktop");

const cards = Array.from(document.querySelectorAll(".card"));

const footerDate = document.getElementById("footer-date");

const date = new Date();

function toggleNavBar() {
  mobileNavbar.classList.toggle("-translate-x-50");
}

function addDark() {
  document.documentElement.classList.toggle("dark");
}

menuBtn.addEventListener("click", () => {
  toggleNavBar();
});
hideNavbar.addEventListener("click", () => {
  toggleNavBar();
});

window.addEventListener("scroll", () => {
  mobileNavbar.classList.add("-translate-x-50");
});

// modeSwith.addEventListener("click", () => {
//   modeSwith.classList.toggle("translate-y-full");
//   addDark();
// });

// modeSwithDesktop.addEventListener("click", () => {
//   modeSwithDesktop.classList.toggle("translate-x-full");
//   addDark();
// });

videoPlay.addEventListener("click", () => {
  document.getElementsByTagName("video")[0].classList.remove("hidden");
  document.getElementsByTagName("video")[0].play();
});

window.addEventListener("scroll", () => {
  document.getElementsByTagName("video")[0].classList.add("hidden");
  document.getElementsByTagName("video")[0].pause();
});

footerDate.innerText =
  "Copyright ©" + date.getFullYear() + "- All right reserved";

const screenSize = window.innerWidth;

if (screenSize < 1024) {
  services.forEach((service) => {
    service.addEventListener("click", function () {
      services.forEach((service) => {
        service.classList.remove("grow");
      });
      this.classList.add("grow");
    });
  });
}

const form = document.getElementById("form");
const submitBtn = document.getElementById("submit");

const formMsg = document.getElementById("form-msg");
const msg = document.getElementById("msg");
let timer;
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nameValue = document.forms["contact-form"].elements["name"].value;
  const emailValue = document.forms["contact-form"].elements["email"].value;
  const message = document.forms["contact-form"].elements["message"].value;

  if (!nameValue || !emailValue || !message) {
    msg.textContent = "You must fill all the fields";
    formMsg.classList.add("msgError");
    clearTimeout(timer);
    timer = setTimeout(() => {
      formMsg.classList.remove("msgError");
    }, 3000);
    return;
  }

  const formData = new FormData(form);
  formData.append("access_key", "25881811-73ef-481a-a7bf-d17156e43d94");

  const originalText = submitBtn.textContent;

  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      msg.textContent = "Success! Your message has been sent.";
      formMsg.classList.add("msgSuccess");
      clearTimeout(timer);
      timer = setTimeout(() => {
        formMsg.classList.remove("msgSuccess");
      }, 3000);
      form.reset();
    } else {
      msg.textContent = `Error: ${data.message}`;
    }
  } catch (error) {
    msg.textContent = "Something went wrong. Please try again.";
    formMsg.classList.add("msgError");
    clearTimeout(timer);
    timer = setTimeout(() => {
      formMsg.classList.remove("msgError");
    }, 3000);
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});
