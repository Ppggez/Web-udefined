// บังคับใช้โทนมืดตลอดเวลาและล้างค่าธีมเดิมที่อาจค้างใน localStorage
(function () {
  try {
    localStorage.removeItem("udefined-theme");
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", "dark");
})();

document.addEventListener("DOMContentLoaded", () => {
  // 1. ระบบเมนูบนมือถือ (Hamburger Menu)
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "เปิดเมนู");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "ปิดเมนู" : "เปิดเมนู");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        !menuToggle.contains(event.target) &&
        !mainNav.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // 2. อัปเดตปีปัจจุบันใน Footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 3. เลือกค่ายอัตโนมัติจาก URL (?camp=...) ในหน้า register.html
  //    key = รหัสค่ายใน camp-detail.html, value = value ของ <option> ใน register.html
  const params = new URLSearchParams(window.location.search);
  const camp = params.get("camp");
  const campSelect = document.getElementById("campChoice");

  const campMap = {
    "ai-data": "AI & Data Science",
    arduino: "Arduino Simulator / Robotic Coding",
    "3d-printing": "Workshop 3D Printing",
    "sut-camp": "SUT Camp",
    "kkbs-camp": "KKBS Camp",
    "japan-camp": "Summer Camp Japan",
    // รหัสเดิม (รองรับลิงก์เก่า)
    ai: "AI & Data Science",
    "activity-4": "SUT Camp",
    "activity-5": "KKBS Camp",
    "activity-6": "Summer Camp Japan"
  };

  if (campSelect && camp && campMap[camp]) {
    campSelect.value = campMap[camp];
  }
});