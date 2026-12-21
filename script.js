document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const DISCORD = "madarauchiha19077";
  const STORAGE_KEY = "preditor_project_requests_v2";

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const toast = $("#toast");
  let toastTimer;

  /* =====================================
     NOTIFICATIONS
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
     NAVIGATION
  ===================================== */

  function openPage(name, updateHistory = true) {
    const target = document.getElementById(name);
    if (!target || !target.classList.contains("page")) return;

    $$(".page").forEach(page =>
      page.classList.toggle("active", page === target)
    );

    $$(".nav-link").forEach(link => {
      const active = link.dataset.page === name;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (updateHistory && location.hash !== "#" + name) {
      history.pushState({ page: name }, "", "#" + name);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchProjectTab(name) {
    const panel = document.getElementById("project-" + name);
    if (!panel) return;

    $$(".project-panel").forEach(item =>
      item.classList.toggle("active", item === panel)
    );

    $$("[data-project-tab]").forEach(tab => {
      const active = tab.dataset.projectTab === name;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  $$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      openPage(link.dataset.page);
    });
  });

  $$("[data-home]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openPage("home");
    });
  });

  $$("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.open);

      if (button.dataset.projectDestination) {
        switchProjectTab(button.dataset.projectDestination);
      }
    });
  });

  $$("[data-project-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      switchProjectTab(tab.dataset.projectTab);
    });
  });

  window.addEventListener("popstate", () => {
    openPage(location.hash.slice(1) || "home", false);
  });

  /* =====================================
     CLOCK
  ===================================== */

  function updateClock() {
    const clock = $("#headerTime");
    if (!clock) return;

    clock.textContent = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  $$(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* =====================================
     DISCORD COPY
  ===================================== */

  async function copyDiscord() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(DISCORD);
      } else {
        const input = document.createElement("textarea");
        input.value = DISCORD;
        input.style.position = "fixed";
        input.style.opacity = "0";

        document.body.appendChild(input);
        input.select();

        const success = document.execCommand("copy");
        input.remove();

        if (!success) throw new Error("Copy failed");
      }

      showToast("DISCORD USERNAME COPIED");
    } catch {
      showToast("COPY FAILED — TRY MANUALLY");
    }
  }

  $("#copyDiscord")?.addEventListener("click", copyDiscord);

  /* =====================================
     REQUEST STORAGE
  ===================================== */

  function getRequests() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];

      const requests = JSON.parse(data);
      return Array.isArray(requests) ? requests : [];
    } catch (error) {
      console.error("PREDITOR storage error:", error);
      return [];
    }
  }

  function saveRequests(requests) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
      return true;
    } catch (error) {
      console.error("PREDITOR save error:", error);
      return false;
    }
  }

  function createId() {
    const now = new Date();

    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("");

    const random = Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase();

    return `PR-${date}-${random}`;
  }

  /* =====================================
     SAFE HTML ELEMENTS
  ===================================== */

  function element(tag, className, value) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;

    return node;
  }

  /* =====================================
     REQUEST DISPLAY
  ===================================== */

  function renderRequests() {
    const list = $("#requestList");
    const count = $("#requestCount");
    const total = $("#totalRequests");

    if (!list) return;

    const requests = getRequests();

    if (count) count.textContent = requests.length;
    if (total) total.textContent = requests.length;

    list.replaceChildren();

    if (!requests.length) {
      const empty = element("div", "empty-requests");

      empty.append(
        element("div", "empty-symbol", "＋"),
        element("h3", "", "No requests yet"),
        element("p", "", "Your project requests will appear here.")
      );

      const button = element(
        "button",
        "btn-secondary",
        "CREATE YOUR FIRST REQUEST"
      );

      button.type = "button";

      button.addEventListener("click", () => {
        switchProjectTab("custom");
        $("#requestName")?.focus();
      });

      empty.appendChild(button);
      list.appendChild(empty);
      return;
    }

    [...requests].reverse().forEach(request => {
      const item = element("article", "request-item");
      const top = element("div", "request-item-top");

      top.appendChild(
        element("span", "request-id", request.id)
      );

      const statusText = request.status || "Pending";
      const safeStatus = [
        "pending",
        "reviewing",
        "accepted",
        "in progress",
        "completed",
        "declined"
      ];

      const statusClass = safeStatus.includes(statusText.toLowerCase())
        ? statusText.toLowerCase().replace(/\s+/g, "-")
        : "pending";

      top.appendChild(
        element("span", "request-status " + statusClass, statusText)
      );

      item.appendChild(top);

      item.appendChild(
        element("h4", "", request.name || "Untitled project")
      );

      item.appendChild(
        element(
          "p",
          "request-item-description",
          request.description || ""
        )
      );

      const meta = element("div", "request-item-meta");

      [request.type, request.budget, request.timeline]
        .filter(Boolean)
        .forEach(value => {
          meta.appendChild(element("span", "", value));
        });

      item.appendChild(meta);

      const bottom = element("div", "request-item-bottom");

      let date = "Date unavailable";

      if (request.createdAt) {
        const parsed = new Date(request.createdAt);

        if (!Number.isNaN(parsed.getTime())) {
          date = parsed.toLocaleDateString("en-IN");
        }
      }

      bottom.append(
        element("span", "", date),
        element("span", "", "PREDITOR / REQUEST")
      );

      item.appendChild(bottom);
      list.appendChild(item);
    });
  }

  /* =====================================
     REQUEST FORM
  ===================================== */

  const form = $("#requestForm");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const name = $("#requestName");
      const type = $("#projectType");
      const description = $("#projectDescription");
      const budget = $("#projectBudget");
      const timeline = $("#projectTimeline");

      if (!name || !type || !description || !budget || !timeline) {
        showToast("FORM ERROR — CHECK HTML");
        return;
      }

      const request = {
        id: createId(),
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
        request.description.length < 10 ||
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

      form.reset();
      renderRequests();
      switchProjectTab("requests");

      showToast("REQUEST SAVED — " + request.id);
    });
  }

  /* =====================================
     INITIALIZATION
  ===================================== */

  renderRequests();

  const initialPage = location.hash.slice(1);

  if (initialPage && document.getElementById(initialPage)?.classList.contains("page")) {
    openPage(initialPage, false);
  } else {
    openPage("home", false);
  }

  console.log("%c PREDITOR / P ", "background:#fff;color:#000;padding:8px;font-weight:bold;");
  console.log("PREDITOR SYSTEM INITIALIZED.");
});

/* =====================================
   PREDITOR AI — CHAT CONNECTION
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const launcher = document.getElementById("aiLauncher");
  const chatWindow = document.getElementById("aiWindow");
  const closeButton = document.getElementById("aiClose");
  const chatForm = document.getElementById("aiForm");
  const chatInput = document.getElementById("aiInput");
  const sendButton = document.getElementById("aiSend");
  const messagesBox = document.getElementById("aiMessages");

  if (
    !launcher ||
    !chatWindow ||
    !closeButton ||
    !chatForm ||
    !chatInput ||
    !sendButton ||
    !messagesBox
  ) {
    console.error("PREDITOR AI: Chat elements not found.");
    return;
  }

  const conversation = [];

  function addMessage(role, message) {
    const bubble = document.createElement("div");
    bubble.className =
      "ai-message " + (role === "user" ? "ai-user" : "ai-bot");

    const heading = document.createElement("strong");
    heading.textContent =
      role === "user" ? "YOU" : "PREDITOR AI";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    bubble.append(heading, paragraph);
    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  launcher.addEventListener("click", () => {
    chatWindow.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    chatInput.focus();
  });

  closeButton.addEventListener("click", () => {
    chatWindow.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
  });

  chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message || sendButton.disabled) return;

    addMessage("user", message);

    conversation.push({
      role: "user",
      content: message
    });

    chatInput.value = "";
    sendButton.disabled = true;
    sendButton.textContent = "...";

    const loadingBubble = document.createElement("div");
    loadingBubble.className = "ai-message ai-bot";
    loadingBubble.textContent = "PREDITOR AI is thinking...";
    messagesBox.appendChild(loadingBubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: conversation.slice(-12)
        })
      });

      const data = await response.json();

      loadingBubble.remove();

      if (!response.ok) {
        throw new Error(
          data.error || "AI service is currently unavailable."
        );
      }

      if (!data.reply) {
        throw new Error("PREDITOR AI returned an empty response.");
      }

      conversation.push({
        role: "assistant",
        content: data.reply
      });

      addMessage("assistant", data.reply);

    } catch (error) {
      loadingBubble.remove();

      console.error("PREDITOR AI:", error);

      addMessage(
        "assistant",
        "Connection error: " +
        (error.message || "Please try again later.")
      );

    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "SEND ↗";
      chatInput.focus();
    }
  });

  console.log("PREDITOR AI CHAT CONNECTED.");
});

