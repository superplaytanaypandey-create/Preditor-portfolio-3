/* =====================================
   PREDITOR / P — SYSTEM SCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const toast = document.getElementById("toast");

  const discordUsername = "madarauchiha19077";

  /* PAGE ENGINE */

  function openPage(pageName, updateHistory = true) {

    const target = document.getElementById(pageName);

    if (!target) return;

    pages.forEach(page => {
      page.classList.remove("active");
    });

    target.classList.add("active");

    navLinks.forEach(link => {
      const isActive = link.dataset.page === pageName;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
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

  /* NAVIGATION */

  navLinks.forEach(link => {

    link.addEventListener("click", () => {
      openPage(link.dataset.page);
    });

  });

  /* HOME LOGO */

  document.querySelectorAll("[data-home]").forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();
      openPage("home");
    });

  });

  /* INTERNAL BUTTONS */

  document.querySelectorAll("[data-open]").forEach(button => {

    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });

  });

  /* LIVE CLOCK */

  function updateClock() {

    const now = new Date();

    const clock = document.getElementById("headerTime");

    if (clock) {
      clock.textContent = now.toLocaleTimeString(
        "en-IN",
        {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }
      );
    }

  }

  updateClock();
  setInterval(updateClock, 1000);

  /* COPYRIGHT YEAR */

  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* TOAST NOTIFICATION */

  let toastTimer;

  function showToast(message) {

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2300);

  }

  /* DISCORD COPY */

  async function copyDiscord() {

    try {

      if (navigator.clipboard && window.isSecureContext) {

        await navigator.clipboard.writeText(discordUsername);

      } else {

        const input = document.createElement("textarea");

        input.value = discordUsername;
        input.style.position = "fixed";
        input.style.opacity = "0";

        document.body.appendChild(input);
        input.select();

        const copied = document.execCommand("copy");

        input.remove();

        if (!copied) {
          throw new Error("Copy failed");
        }

      }

      showToast("DISCORD USERNAME COPIED");

    } catch (error) {

      showToast("COPY FAILED — TRY MANUALLY");

    }

  }

  document.getElementById("copyDiscord")
    ?.addEventListener("click", copyDiscord);

  /* BROWSER BACK AND FORWARD */

  window.addEventListener("popstate", () => {

    const pageName = location.hash.slice(1) || "home";

    openPage(pageName, false);

  });

  /* LOAD CORRECT PAGE */

  const initialPage = location.hash.slice(1);

  if (initialPage && document.getElementById(initialPage)) {
    openPage(initialPage, false);
  } else {
    openPage("home", false);
  }

  /* SYSTEM READY */

  console.log("%c PREDITOR / P ", 
    "background:#fff;color:#000;padding:8px;font-weight:bold;"
  );

  console.log("FUTURE SYSTEM INITIALIZED.");

});
