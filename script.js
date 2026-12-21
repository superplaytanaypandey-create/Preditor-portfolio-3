/* ===================================
   PREDITOR — MAIN JAVASCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const navigation = document.getElementById("navigation");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const toast = document.getElementById("toast");

  // CONFIGURATION
  const discordUsername = "madarauchiha19077";

  // PAGE NAVIGATION
  function openPage(pageName, updateHistory = true) {

    const targetPage = document.getElementById(pageName);

    if (!targetPage) return;

    // Hide all pages
    pages.forEach(page => {
      page.classList.remove("active");
    });

    // Show selected page
    targetPage.classList.add("active");

    // Update navigation buttons
    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === pageName
      );
    });

    // Close mobile navigation
    navigation?.classList.remove("open");

    // Update URL
    if (updateHistory) {
      history.pushState(
        { page: pageName },
        "",
        "#" + pageName
      );
    }

    // Start at top of page
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // NAVIGATION BUTTONS
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      openPage(link.dataset.page);
    });
  });

  // INTERNAL PAGE BUTTONS
  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });
  });

  // MOBILE MENU
  menuToggle?.addEventListener("click", () => {
    navigation?.classList.toggle("open");
  });

  // CLOSE MENU WHEN CLICKING OUTSIDE
  document.addEventListener("click", event => {

    if (
      navigation &&
      menuToggle &&
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navigation.classList.remove("open");
    }

  });

  // LIVE CLOCK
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

  // COPYRIGHT YEAR
  document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  // TOAST NOTIFICATION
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

  // COPY TO CLIPBOARD
  async function copyDiscord() {

    try {

      await navigator.clipboard.writeText(discordUsername);

      showToast("DISCORD USERNAME COPIED");

    } catch (error) {

      // Fallback for browsers without clipboard support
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

  // DISCORD BUTTONS
  document.getElementById("copyDiscord")
    ?.addEventListener("click", copyDiscord);

  document.getElementById("copyDiscord2")
    ?.addEventListener("click", copyDiscord);

  // BROWSER BACK / FORWARD
  window.addEventListener("popstate", () => {

    const pageName = window.location.hash.replace("#", "") || "home";

    openPage(pageName, false);

  });

  // LOAD PAGE FROM URL HASH
  const initialPage = window.location.hash.replace("#", "");

  if (initialPage && document.getElementById(initialPage)) {
    openPage(initialPage, false);
  } else {
    openPage("home", false);
  }

});
