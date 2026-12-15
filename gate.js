/* Simple privacy gate: keeps casual visitors out if the link gets forwarded.
   Not real security — anyone reading the code can find the answer. */
(function () {
  const KEY = "sneham_gate";
  const ANSWERS = ["baludu", "balludu", "baaludu", "ammayi", "ammai", "ammaayi"]; // accepted spellings
  const params = new URLSearchParams(location.search);
  const gate = document.getElementById("gate");
  if (localStorage.getItem(KEY) === "1" || params.get("preview") === CONFIG.previewKey) return;

  window.GATE_PENDING = true;
  gate.hidden = false;
  document.body.style.overflow = "hidden";
  const input = document.getElementById("gateInput"), msg = document.getElementById("gateMsg");
  let tries = 0;
  document.getElementById("gateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.toLowerCase().replace(/[^a-z]/g, "");
    if (ANSWERS.some((a) => a.replace(/[^a-z]/g, "") === v)) {
      localStorage.setItem(KEY, "1");
      gate.classList.add("open");
      document.body.style.overflow = "";
      dispatchEvent(new Event("gateopen"));
      setTimeout(() => gate.remove(), 900);
    } else {
      tries++;
      input.value = "";
      gate.querySelector(".gate-card").classList.remove("nope"); void gate.offsetWidth;
      gate.querySelector(".gate-card").classList.add("nope");
      msg.textContent = tries < 3 ? "Hmm, not quite. Try again 🙂" : "This door is only for one person 🙂";
    }
  });
  setTimeout(() => input.focus(), 300);
})();
