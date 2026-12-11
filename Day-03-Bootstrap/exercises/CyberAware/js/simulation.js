/* ==========================================================================
   CYBERAWARE INTERACTIVE PHISHING AWARENESS SIMULATION
   Fictional sample email with clickable suspicious indicators
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initPhishingSimulation();
});

const SIMULATION_FLAGS = {
  sender: {
    label: "Suspicious Sender Domain",
    explanation:
      "Uses 'paypa1-support-verify.com' (replacing the letter 'l' with '1' and adding extra words) instead of an official domain."
  },
  urgency: {
    label: "High-Pressure Urgency",
    explanation:
      "Threats like 'Suspended in 2 Hours' are engineered to induce panic so you act without double-checking."
  },
  greeting: {
    label: "Generic Greeting",
    explanation:
      "Real financial institutions usually address account holders by name rather than 'Dear Valued Customer'."
  },
  link: {
    label: "Fake Credential Link",
    explanation:
      "Points to an unencrypted 'http://' lookalike URL on a completely unrelated '.ru' domain to harvest login details."
  },
  attachment: {
    label: "Dangerous Executable Attachment",
    explanation:
      "Legitimate verification checks never arrive as '.exe' programs—running this would likely install malware."
  }
};

function initPhishingSimulation() {
  const hotspots = document.querySelectorAll(".hotspot[data-flag]");
  const selectedCounter = document.getElementById("selectedCounter");
  const checkBtn = document.getElementById("checkSimBtn");
  const resetBtn = document.getElementById("resetSimBtn");
  const defaultState = document.getElementById("simDefaultState");
  const resultState = document.getElementById("simResultState");
  const scoreTitle = document.getElementById("simScoreTitle");
  const scoreSubtitle = document.getElementById("simScoreSubtitle");
  const breakdownList = document.getElementById("simBreakdownList");

  if (!hotspots.length || !checkBtn || !resetBtn) return;

  const totalFlags = Object.keys(SIMULATION_FLAGS).length;
  const selectedFlags = new Set();
  let isSubmitted = false;

  const updateCounter = () => {
    selectedCounter.textContent = `${selectedFlags.size} / ${totalFlags} Flagged`;
  };

  hotspots.forEach((spot) => {
    spot.setAttribute("aria-pressed", "false");

    spot.addEventListener("click", () => {
      if (isSubmitted) return;

      const flag = spot.dataset.flag;
      if (selectedFlags.has(flag)) {
        selectedFlags.delete(flag);
        spot.classList.remove("is-selected");
        spot.setAttribute("aria-pressed", "false");
      } else {
        selectedFlags.add(flag);
        spot.classList.add("is-selected");
        spot.setAttribute("aria-pressed", "true");
      }

      updateCounter();
    });
  });

  checkBtn.addEventListener("click", () => {
    isSubmitted = true;
    checkBtn.disabled = true;

    let spottedCount = 0;
    breakdownList.innerHTML = "";

    hotspots.forEach((spot) => {
      const flag = spot.dataset.flag;
      spot.classList.remove("is-selected");

      if (selectedFlags.has(flag)) {
        spot.classList.add("is-found");
      } else {
        spot.classList.add("is-missed");
      }
    });

    Object.entries(SIMULATION_FLAGS).forEach(([key, info]) => {
      const wasSpotted = selectedFlags.has(key);
      if (wasSpotted) spottedCount += 1;

      const item = document.createElement("div");
      item.className = `sim-flag-item${wasSpotted ? "" : " missed"}`;

      const title = document.createElement("strong");
      title.textContent = `${wasSpotted ? "✓ Spotted" : "✕ Missed"} — ${info.label}`;

      const desc = document.createElement("span");
      desc.textContent = info.explanation;

      item.appendChild(title);
      item.appendChild(desc);
      breakdownList.appendChild(item);
    });

    scoreTitle.textContent = `You spotted ${spottedCount} of ${totalFlags} red flags`;
    if (spottedCount === totalFlags) {
      scoreSubtitle.textContent =
        "Sharp eye! You caught every phishing indicator in the message before clicking.";
    } else if (spottedCount >= 3) {
      scoreSubtitle.textContent =
        "Good instincts! Review the missed clues below so none slip past you next time.";
    } else {
      scoreSubtitle.textContent =
        "Attack emails rely on subtle clues. Review each highlighted red flag to sharpen your detection.";
    }

    defaultState.classList.add("hidden");
    resultState.classList.remove("hidden");
  });

  resetBtn.addEventListener("click", () => {
    isSubmitted = false;
    checkBtn.disabled = false;
    selectedFlags.clear();
    updateCounter();

    hotspots.forEach((spot) => {
      spot.classList.remove("is-selected", "is-found", "is-missed");
      spot.setAttribute("aria-pressed", "false");
    });

    breakdownList.innerHTML = "";
    resultState.classList.add("hidden");
    defaultState.classList.remove("hidden");
  });

  updateCounter();
}
