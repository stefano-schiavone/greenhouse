let weekChart;
let currentNumLines = 0;
let currentDatasetType = "Temperature"; // Default dataset to Temperature

// Store all datasets (temperature, humidity, light) once fetched
let temperatureData = [];
let humidityData = [];
let lightData = [];

// The status of thread isnt being passed to the frontend
function checkThreadStatus() {
  fetch("/thread-status")
    .then((response) => response.json())
    .then((data) => {
      if (data.complete) {
        setTimeout(() => {
          window.location.reload();
        }, 3000); // Reload the page after 3 seconds
      }
    });
}

// Helper functions for max and min calculations
function getHighest(arr) {
  return arr.length === 0 ? null : Math.max(...arr);
}

function getLowest(arr) {
  return arr.length === 0 ? null : Math.min(...arr);
}

// Function to fetch the last numLines lines from the NDJSON file
async function fetchLastNdjsonLines(url, numLines) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const text = await response.text();
    const lines = text.trim().split("\n");

    if (lines.length < numLines) {
      console.warn(
        `Not enough lines in NDJSON. Requested: ${numLines}, Available: ${lines.length}`
      );
    }

    const data = lines.slice(-numLines).map((line) => JSON.parse(line));
    return data;
  } catch (error) {
    console.error("Error fetching NDJSON:", error);
    return [];
  }
}

// Function to update the chart with selected dataset
function updateChart() {
  let dataToDisplay;
  switch (currentDatasetType) {
    case "Temperature":
      dataToDisplay = temperatureData.slice(-currentNumLines);
      weekChart.data.datasets[0].label = "Temperature";
      updateMaxMin(temperatureData);
      break;
    case "Humidity":
      dataToDisplay = humidityData.slice(-currentNumLines);
      weekChart.data.datasets[0].label = "Humidity";
      updateMaxMin(humidityData);
      break;
    case "Light":
      dataToDisplay = lightData.slice(-currentNumLines);
      weekChart.data.datasets[0].label = "Light";
      updateMaxMin(lightData);
      break;
  }

  weekChart.data.datasets[0].data = dataToDisplay;
  weekChart.update(); // Redraw the chart with new data
}

// Function to update max and min values for the currently active tab
function updateMaxMin(data) {
  const maxValue = getHighest(data);
  const minValue = getLowest(data);

  const maxElement = document.querySelector(
    ".dataTab.selected .maxValue .statValue"
  );
  const minElement = document.querySelector(
    ".dataTab.selected .minValue .statValue"
  );

  if (maxElement && minElement) {
    maxElement.textContent = maxValue !== null ? maxValue : "N/A";
    minElement.textContent = minValue !== null ? minValue : "N/A";
  }
}

// Function to update max and min values for all tabs
function updateMaxMinForAll() {
  // Update Temperature tab
  const tempMaxElement = document.querySelector(
    ".dataTab[data-type='temperature'] .maxValue .statValue"
  );
  const tempMinElement = document.querySelector(
    ".dataTab[data-type='temperature'] .minValue .statValue"
  );
  tempMaxElement.textContent = getHighest(temperatureData) || "N/A";
  tempMinElement.textContent = getLowest(temperatureData) || "N/A";

  // Update Humidity tab
  const humidityMaxElement = document.querySelector(
    ".dataTab[data-type='humidity'] .maxValue .statValue"
  );
  const humidityMinElement = document.querySelector(
    ".dataTab[data-type='humidity'] .minValue .statValue"
  );
  humidityMaxElement.textContent = getHighest(humidityData) || "N/A";
  humidityMinElement.textContent = getLowest(humidityData) || "N/A";

  // Update Light tab
  const lightMaxElement = document.querySelector(
    ".dataTab[data-type='light'] .maxValue .statValue"
  );
  const lightMinElement = document.querySelector(
    ".dataTab[data-type='light'] .minValue .statValue"
  );
  lightMaxElement.textContent = getHighest(lightData) || "N/A";
  lightMinElement.textContent = getLowest(lightData) || "N/A";
}

function startCounter(url) {
  const intervalId = setInterval(() => {
    fetchLastNdjsonLines(url, currentNumLines + 1).then((data) => {
      if (data.length > 0) {
        // Update the global dataset arrays with new data
        temperatureData = data.map((entry) => entry.averageTemperature);
        humidityData = data.map((entry) => entry.averageHumidity);
        lightData = data.map((entry) => entry.averageLight);

        currentNumLines = Math.min(currentNumLines + 1, 7); // Limit to 7 lines

        // Update max/min values for all datasets
        updateMaxMinForAll();

        // Update the chart based on the current dataset
        updateChart();

        if (currentNumLines === 7) {
          clearInterval(intervalId); // Stop fetching new data when 7 points are reached
          // Start the checkThreadStatus function every 500 milliseconds
          const checkStatusIntervalId = setInterval(() => {
            checkThreadStatus();
          }, 500);
        }
      }
    });
  }, 8000); // Interval timing for fetching new data
}

document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("weekChart").getContext("2d");

  // Initialize the chart
  weekChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ], // Days of the week
      datasets: [
        {
          label: "Temperature", // Default dataset label
          data: Array(7).fill(null), // Start with 7 empty points
          borderColor: "rgba(196, 96, 21, 1)",
          backgroundColor: "rgba(196, 96, 21, 0.2)",
          borderWidth: 2,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });

  // Start fetching data and update chart
  startCounter("/datasets/dailyAverages.ndjson");

  // Tab handling
  document.querySelectorAll(".dataTab").forEach((tab) => {
    tab.addEventListener("click", () => {
      // Deselect all tabs and select the clicked one
      document
        .querySelectorAll(".dataTab")
        .forEach((t) => t.classList.remove("selected"));
      tab.classList.add("selected");

      // Set current dataset type based on clicked tab
      currentDatasetType =
        tab.dataset.type.charAt(0).toUpperCase() + tab.dataset.type.slice(1);

      // Update the chart with preloaded data
      updateChart();
    });
  });
});
