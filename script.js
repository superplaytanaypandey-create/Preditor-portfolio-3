const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

function openPage(pageName) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === pageName);
  });

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.open);
  });
});

// Discord username copy
const copyButton = document.getElementById("copyDiscord");
const discordName = "madarauchiha19077";
const toast = document.getElementById("toast");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(discordName);
    toast.textContent = "DISCORD USERNAME COPIED ✓";
  } catch (error) {
    toast.textContent = "USERNAME: " + discordName;
  }

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
});

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();
