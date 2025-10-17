document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("#toggleBtn");

  links.forEach((link) => {
    link.addEventListener("click", function () {
      this.classList.toggle("bg-btn");
    });
  });
});

const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  content.classList.toggle("active");
});
// ====== الرسم البياني ======
// ====== الرسم الخطي (المبيعات) ======
const ctx = document.getElementById("salesChart");

// ====== الجدول ======
$(document).ready(function () {
  $("#ordersTable").DataTable({
    language: {
      url: "//cdn.datatables.net/plug-ins/1.13.6/i18n/ar.json",
    },
  });
});

$(".slider").slick({
  infinite: true,
  arrows: false,
  speed: 500,
  fade: true,
  cssEase: "linear",
  autoplay: true,
  autoplaySpeed: 1500,
});
