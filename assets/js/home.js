new Chart(ctx, {
  type: "line", // Chart type (Line)
  data: {
    labels: ["January", "February", "March", "April", "May", "June", "July"], // Months
    datasets: [
      {
        label: "Sales ($)", // Dataset label
        data: [480, 600, 800, 500, 900, 700, 1000], // Values
        borderColor: "blue", // Line color
        borderWidth: 2, // Line thickness
        fill: true, // Fill under the line
        tension: 0.4, // Curve of the line
        backgroundColor: "rgba(0, 1, 3, 0.2)", // Fill color under the line
        pointHoverRadius: 6, // Point size on hover
        pointHoverBackgroundColor: "blue", // Point color on hover
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        display: false,
      },
    },
  },
  // Responsive chart
});