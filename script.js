/* =====================================
   PREDITOR — MAIN SCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const toast = document.getElementById("toast");

  const discordUsername = "madarauchiha19077";

  /* PAGE NAVIGATION */

  function openPage(pageName, updateHistory = true) {

    const target = document.getElementById(pageName);

    if (!target) return;

    pages.forEach(page => {
      page.classList.remove("active");
    });

    target.classList.add("active");

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === pageName
      );
    });

    if (updateHistory) {
      history.pushState(
        { page: pageName },
        "",
        "#" + pageName
      );
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

  /* NAVIGATION BUTTONS */

  navLinks.forEach(link => {

    link.addEventListener("click", () => {
      openPage(link.dataset.page);
    });

  });

  /* HOME PAGE LOGO */

  document.querySelectorAll("[data-home]").forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();
      openPage("home");
    });

  });

  /* INTERNAL PAGE BUTTONS */

  document.querySelectorAll("[data-open]").forEach(button => {

    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });

  });

  /* LIVE CLOCK AND DATE */

  function updateClock() {

    const now = new Date();

    const clock = document.getElementById("clock");
    const date = document.getElementById("date");

    if (clock) {
      clock.textContent = now.toLocaleTimeString(
        "en-IN",
        {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        }
      );
    }

    if (date) {
      date.textContent = now.toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric"
        }
      ).toUpperCase();
    }

  }

  updateClock();
  setInterval(updateClock, 1000);

  /* COPYRIGHT YEAR */

  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* TOAST */

  let toastTimeout;

  function showToast(message) {

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);

  }

  /* DISCORD COPY */

  async function copyDiscord() {

    try {

      await navigator.clipboard.writeText(discordUsername);

      showToast("DISCORD USERNAME COPIED");

    } catch (error) {

      const textArea = document.createElement("textarea");

      textArea.value = discordUsername;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";

      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand("copy");
        showToast("DISCORD USERNAME COPIED");
      } catch {
        showToast("COPY FAILED — TRY MANUALLY");
      }

      textArea.remove();

    }

  }

  document.getElementById("copyDiscord")
    ?.addEventListener("click", copyDiscord);

  /* BROWSER BACK AND FORWARD */

  window.addEventListener("popstate", () => {

    const pageName = location.hash.slice(1) || "home";

    openPage(pageName, false);

  });

  /* OPEN PAGE FROM URL */

  const initialPage = location.hash.slice(1);

  if (initialPage && document.getElementById(initialPage)) {
    openPage(initialPage, false);
  } else {
    openPage("home", false);
  }

});
