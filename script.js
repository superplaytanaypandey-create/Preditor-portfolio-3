document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =====================================
     PREDITOR / SYSTEM CONFIG
  ===================================== */

  const DISCORD_USERNAME = "madarauchiha19077";
  const STORAGE_KEY = "preditor_project_requests_v1";

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const toast = document.getElementById("toast");

  let toastTimer;

  /* =====================================
     TOAST NOTIFICATIONS
  ===================================== */

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  /* =====================================
     PAGE NAVIGATION
  ===================================== */

  function openPage(pageName, updateHistory = true) {
    const target = document.getElementById(pageName);

    if (!target) return;

    pages.forEach(page => {
      page.classList.remove("active");
    });

    target.classList.add("active");

    navLinks.forEach(link => {
      const active = link.dataset.page === pageName;

      link.classList.toggle("active", active);

      if (active) {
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

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      openPage(link.dataset.page);
    });
  });

  document.querySelectorAll("[data-home]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openPage("home");
    });
  });

  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      const destination = button.dataset.open;

      openPage(destination);

      if (destination === "projects") {
        const requestedTab = button.dataset.projectDestination;

        if (requestedTab) {
          switchProjectTab(requestedTab);
        }
      }
    });
  });

  window.addEventListener("popstate", () => {
    const pageName = location.hash.slice(1) || "home";
    openPage(pageName, false);
  });

  /* =====================================
     PROJECT TABS
  ===================================== */

  function switchProjectTab(tabName) {
    const tabs = document.querySelectorAll("[data-project-tab]");
    const panels = document.querySelectorAll(".project-panel");

    const targetPanel = document.getElementById(
      "project-" + tabName
    );

    if (!targetPanel) return;

    tabs.forEach(tab => {
      const active = tab.dataset.projectTab === tabName;

      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    panels.forEach(panel => {
      panel.classList.toggle(
        "active",
        panel.id === "project-" + tabName
      );
    });
  }

  document.querySelectorAll("[data-project-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      switchProjectTab(tab.dataset.projectTab);
    });
  });

  document.querySelectorAll("[data-project-destination]").forEach(button => {
    button.addEventListener("click", () => {
      switchProjectTab(button.dataset.projectDestination);
    });
  });

  /* =====================================
     CLOCK AND FOOTER YEAR
  ===================================== */

  function updateClock() {
    const clock = document.getElementById("headerTime");

    if (!clock) return;

    clock.textContent = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* =====================================
     DISCORD COPY
  ===================================== */

  async function copyDiscord() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(DISCORD_USERNAME);
      } else {
        const input = document.createElement("textarea");

        input.value = DISCORD_USERNAME;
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

  document.getElementById("copyDiscord")?.addEventListener(
    "click",
    copyDiscord
  );

  /* =====================================
     PROJECT REQUEST STORAGE
  ===================================== */

  function getRequests() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return [];

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Request storage error:", error);
      return [];
    }
  }

  function saveRequests(requests) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(requests)
      );

      return true;
    } catch (error) {
      console.error("Unable to save requests:", error);
      return false;
    }
  }

  function createRequestId() {
    const date = new Date();

    const datePart = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("");

    const randomPart = Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase();

    return "PR-" + datePart + "-" + randomPart;
  }

  /* =====================================
     SAFE HTML ELEMENT HELPERS
  ===================================== */

  function createElement(tag, className, content) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (content !== undefined) {
      element.textContent = content;
    }

    return element;
  }

  /* =====================================
     DISPLAY REQUESTS
  ===================================== */

  function renderRequests() {
    const requestList = document.getElementById("requestList");
    const requestCount = document.getElementById("requestCount");
    const totalRequests = document.getElementById("totalRequests");

    if (!requestList) return;

    const requests = getRequests();

    if (requestCount) {
      requestCount.textContent = requests.length;
    }

    if (totalRequests) {
      totalRequests.textContent = requests.length;
    }

    requestList.replaceChildren();

    if (requests.length === 0) {
      const empty = createElement("div", "empty-requests");

      empty.appendChild(
        createElement("div", "empty-symbol", "＋")
      );

      empty.appendChild(
        createElement("h3", "", "No requests yet")
      );

      empty.appendChild(
        createElement(
          "p",
          "",
          "Your project requests will appear here."
        )
      );

      const button = createElement(
        "button",
        "btn-secondary",
        "CREATE YOUR FIRST REQUEST"
      );

      button.type = "button";

      button.addEventListener("click", () => {
        switchProjectTab("custom");

        document.getElementById("requestName")?.focus();
      });

      empty.appendChild(button);
      requestList.appendChild(empty);

      return;
    }

    [...requests].reverse().forEach(request => {
      const item = createElement("article", "request-item");

      const top = createElement("div", "request-item-top");

      top.appendChild(
        createElement("span", "request-id", request.id)
      );

      const status = createElement(
        "span",
        "request-status " +
          String(request.status || "Pending").toLowerCase().replace(/\s+/g, "-"),
        request.status || "Pending"
      );

      top.appendChild(status);
      item.appendChild(top);

      item.appendChild(
        createElement("h4", "", request.name || "Untitled request")
      );

      item.appendChild(
        createElement(
          "p",
          "request-item-description",
          request.description || ""
        )
      );

      const meta = createElement("div", "request-item-meta");

      [
        request.type,
        request.budget,
        request.timeline
      ].filter(Boolean).forEach(value => {
        meta.appendChild(
          createElement("span", "", value)
        );
      });

      item.appendChild(meta);

      const bottom = createElement("div", "request-item-bottom");

      const created = request.createdAt
        ? new Date(request.createdAt).toLocaleDateString("en-IN")
        : "Date unavailable";

      bottom.appendChild(
        createElement("span", "", created)
      );

      bottom.appendChild(
        createElement("span", "", "PREDITOR / REQUEST")
      );

      item.appendChild(bottom);
      requestList.appendChild(item);
    });
  }

  /* =====================================
     SUBMIT PROJECT REQUEST
  ===================================== */

  const requestForm = document.getElementById("requestForm");

  if (requestForm) {
    requestForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("requestName");
      const type = document.getElementById("projectType");
      const description = document.getElementById("requestDescription");
      const budget = document.getElementById("projectBudget");
      const timeline = document.getElementById("projectTimeline");

      if (!name || !type || !description || !budget || !timeline) {
        showToast("FORM ERROR — CHECK HTML FIELD IDS");
        return;
      }

      const request = {
        id: createRequestId(),
        name: name.value.trim(),
        type: type.value,
        description: description.value.trim(),
        budget: budget.value,
        timeline: timeline.value,
        status: "Pending",
        createdAt: new Date().toISOString()
      };

      if (
        !request.name ||
        !request.type ||
        !request.description ||
        !request.budget ||
        !request.timeline
      ) {
        showToast("PLEASE COMPLETE ALL FIELDS");
        return;
      }

      const requests = getRequests();

      requests.push(request);

      if (!saveRequests(requests)) {
        showToast("SAVE FAILED — CHECK BROWSER STORAGE");
        return;
      }

      requestForm.reset();

      renderRequests();
      switchProjectTab("requests");

      showToast("REQUEST SAVED — " + request.id);
    });
  }

  /* =====================================
     INITIALIZE
  ===================================== */

  renderRequests();

  const initialPage = location.hash.slice(1);

  if (initialPage && document.getElementById(initialPage)) {
    openPage(initialPage, false);
  } else {
    openPage("home", false);
  }

  console.log(
    "%c PREDITOR / P ",
    "background:#fff;color:#000;padding:8px;font-weight:bold;"
  );

  console.log("FUTURE SYSTEM INITIALIZED.");
  console.log("PROJECT REQUEST SYSTEM ONLINE.");
});
