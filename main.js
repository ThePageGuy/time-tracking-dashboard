const template = document.getElementById("card-template");

const cardsContainer = document.getElementById("cards-container");

const timeframeButtons = document.querySelectorAll(
  ".profile-card__button"
);

const timeframeLabels = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month"
};

const state = {
  currentTimeframe: "daily",
  activities: []
};

async function loadJsonData() {

  try {

    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {

    console.error("Error loading JSON:", error);

  }

}

function createCard(activity) {

  const clone = document.importNode(
    template.content,
    true
  );

  const card = clone.querySelector(".card");

  const icon = clone.querySelector(".card__icon");

  const title = clone.querySelector(".card__title");

  const hours = clone.querySelector(".card__hours");

  const previous = clone.querySelector(".card__previous");

  const timeframe =
    activity.timeframes[state.currentTimeframe];

  // Category Color
  card.classList.add(activity.category);

  // Icon
  icon.src = activity.icon;

  icon.alt = "";

  // Title
  title.textContent = activity.title;

  // Current Hours
  hours.textContent =
    `${timeframe.current}hr${timeframe.current !== 1 ? "s" : ""}`;

  // Previous Hours
  previous.textContent =
    `${timeframeLabels[state.currentTimeframe]} - ${timeframe.previous}hr${timeframe.previous !== 1 ? "s" : ""}`;

  return clone;

}

function renderCards() {

  cardsContainer.innerHTML = "";

  for (const activity of state.activities) {

    const card = createCard(activity);

    cardsContainer.appendChild(card);

  }

}

function updateActiveButton(selectedButton) {

  timeframeButtons.forEach((button) => {

    button.setAttribute("aria-pressed", "false");

  });

  selectedButton.setAttribute(
    "aria-pressed",
    "true"
  );

}

function updateDashboard(timeframe, button) {

  state.currentTimeframe = timeframe;

  updateActiveButton(button);

  renderCards();

}

function initializeTimeframeButtons() {

  timeframeButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const timeframe =
        button.dataset.timeframe;

      updateDashboard(
        timeframe,
        button
      );

    });

  });

}

async function initializeDashboard() {

  state.activities = await loadJsonData();

  renderCards();

  initializeTimeframeButtons();

}

initializeDashboard();