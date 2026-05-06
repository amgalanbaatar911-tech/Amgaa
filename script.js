const frame = document.getElementById("frame");
const homePanel = document.getElementById("homePanel");
const navButtons = Array.from(document.querySelectorAll(".nav-button"));
const defaultFrameTitle = "Танилцуулгын агуулга";

function setActiveButton(activeButton) {
  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button === activeButton);
  });
}

function loadPage(page, activeButton) {
  setActiveButton(activeButton);

  if (page === "home") {
    frame.classList.add("is-hidden");
    homePanel.classList.remove("is-hidden");
    frame.src = "about:blank";
    frame.title = defaultFrameTitle;
    return;
  }

  homePanel.classList.add("is-hidden");
  frame.classList.remove("is-hidden");
  frame.src = page;
  frame.title = activeButton.textContent.trim();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    loadPage(button.dataset.src, button);
  });
});
