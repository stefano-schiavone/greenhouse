// Store monthly data
let monthlyTemperatureData = [];
let monthlyHumidityData = [];
let monthlyLightData = [];
let timestamps = [];
let selectedDatasetType = "Temperature"; // Default selected type
let lastMonthChart;

// Function to fetch monthly averages data
async function fetchMonthlyAverages() {
  try {
    const response = await fetch("/datasets/monthlyAverages.ndjson");
    const text = await response.text();
    const lines = text.trim().split("\n");
    const data = lines.map((line) => JSON.parse(line));
    return data;
  } catch (error) {
    console.error("Error fetching monthly averages:", error);
    return [];
  }
}

// Function to update chart based on selected dataset
function updateChartData() {
  let dataToDisplay = [];

  // Determine data to display based on selected dataset
  switch (selectedDatasetType) {
    case "Temperature":
      dataToDisplay = monthlyTemperatureData;
      lastMonthChart.data.datasets[0].label = "Temperature";
      break;
    case "Humidity":
      dataToDisplay = monthlyHumidityData;
      lastMonthChart.data.datasets[0].label = "Humidity";
      break;
    case "Light":
      dataToDisplay = monthlyLightData;
      lastMonthChart.data.datasets[0].label = "Light";
      break;
  }

  // Prepare data for chart
  lastMonthChart.data.labels = timestamps; // Use timestamps as labels
  lastMonthChart.data.datasets[0].data = dataToDisplay; // Set data points
  lastMonthChart.data.datasets[0].label = selectedDatasetType; // Update the label

  // Update y-axis title based on selected dataset
  lastMonthChart.options.scales.y.title.text = selectedDatasetType;

  lastMonthChart.update(); // Update the chart
}

// Function to initialize the chart data
async function initializeChartData() {
  const monthlyData = await fetchMonthlyAverages();

  // Separate data into monthly averages and extract timestamps
  timestamps = monthlyData.map((entry) => entry.timestamp);
  monthlyTemperatureData = monthlyData.map((entry) => entry.averageTemperature);
  monthlyHumidityData = monthlyData.map((entry) => entry.averageHumidity);
  monthlyLightData = monthlyData.map((entry) => entry.averageLight);

  // Update chart with initial data
  updateChartData();
}

// DOMContentLoaded event to ensure the DOM is ready before executing code
document.addEventListener("DOMContentLoaded", async function () {
  // Event listeners for tabs
  document.querySelectorAll(".dataTab").forEach((tab) => {
    tab.addEventListener("click", () => {
      // Deselect all tabs and select the clicked one
      document
        .querySelectorAll(".dataTab")
        .forEach((t) => t.classList.remove("selected"));
      tab.classList.add("selected");

      // Set current dataset type based on clicked tab
      selectedDatasetType =
        tab.dataset.type.charAt(0).toUpperCase() + tab.dataset.type.slice(1);

      // Update the chart with preloaded data
      updateChartData();
    });
  });

  // Initialize the chart
  lastMonthChart = new Chart(document.getElementById("lastMonthChart"), {
    type: "line",
    data: {
      labels: [], // Will be filled later with timestamps
      datasets: [
        {
          label: selectedDatasetType,
          data: [], // Will be filled based on the selected dataset
          borderColor: "rgba(196, 96, 21, 1)",
          backgroundColor: "rgba(196, 96, 21, 0.2)",
          borderWidth: 2,
          fill: true,
        },
      ],
    },
    options: {
      scales: {
        x: {
          display: false, // Hide x-axis labels
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: selectedDatasetType, // Initial title based on the selected dataset
          },
        },
      },
    },
  });

  // Fetch and initialize data
  await initializeChartData();
});
