document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".link-nav a");
  let currentPage = window.location.pathname.split("/").pop();

  // لو الصفحة الرئيسية بدون ملف، اعتبرها index.html
  if (currentPage === "") {
    currentPage = "index.html";
  }

  links.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.parentElement.classList.add("link-active");
    } else {
      link.parentElement.classList.remove("link-active");
    }
  });
});

new Chart(ctx, {
  type: "line",
  data: {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      // "October",
      // "November",
      // "December",
    ],
    datasets: [
      {
        label: "Organic search",
        data: [500, 600, 700, 500, 1000, 700, 1000, 900, 920, 1100, 950, 1200],
        borderColor: "blue",
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        backgroundColor: "rgba(0,0,0,0)",
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "blue",
      },
      {
        label: "Referral",
        data: [400, 800, 900, 700, 1000, 600, 600, 800, 800, 900, 880, 1020],
        borderColor: "green",
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        backgroundColor: "rgba(0,0,0,0)",
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "green",
      },
      {
        label: "Social media",
        data: [480, 500, 500, 800, 1000, 400, 900, 650, 700, 1000, 880, 1100],
        borderColor: "black",
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        backgroundColor: "rgba(0,0,0,0)",
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "black",
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        display: true, // تظهر القيم على المحور Y
      },
    },
  },
});

const ctx2 = document.getElementById("trafficChart").getContext("2d");
new Chart(ctx2, {
  type: "doughnut", // أو pie حسب ذوقك
  data: {
    labels: ["Organic search", "Referral", "Social media"],
    datasets: [
      {
        data: [200, 650, 400, 900],
        backgroundColor: [
          "rgba(54, 162, 235, 0.7)", // أزرق
          "rgba(75, 192, 192, 0.7)", // أخضر
          "rgba(255, 99, 132, 0.7)",  // أحمر
          "rgba(99, 255, 120, 0.7)"  // أحمر
        ],
        borderColor: "#fff",
        borderWidth: 2
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});

