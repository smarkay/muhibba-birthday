document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggle");
  const btn = document.getElementById("btn");
  const typeEl = document.getElementById("typeLine");

  let typedOnce = false;

  function typeText(text, speed = 28) {
    typeEl.textContent = "";
    let i = 0;
    const timer = setInterval(() => {
      typeEl.textContent += text[i++];
      if (i >= text.length) clearInterval(timer);
    }, speed);
  }

  // When revealed
  toggle.addEventListener("change", () => {
    if (toggle.checked) {
      btn.textContent = "Tap again… I mean every word 🤍";

      if (!typedOnce) {
        typeText("Muhibba… you’re one of the best things that ever happened to my life 🤍", 28);
        typedOnce = true;
      }
    } else {
      btn.textContent = "Tap… I wrote this for you 🤍";
    }
  });
});
