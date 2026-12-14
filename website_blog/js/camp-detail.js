/* =========================================================
   CAMP DETAIL PAGE
   แสดงเนื้อหาค่ายจาก <template id="camp-..."> ใน camp-detail.html
   ตามพารามิเตอร์ ?camp=... ใน URL
   ========================================================= */

// รหัสค่ายเดิม (ลิงก์เก่า) → รหัสค่ายใหม่
const CAMP_ALIASES = {
  "activity-4": "sut-camp",
  "activity-5": "kkbs-camp",
  "activity-6": "japan-camp"
};

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("camp") || "ai-data";
  const campId = CAMP_ALIASES[requestedId] || requestedId;

  const template =
    document.getElementById(`camp-${campId}`) ||
    document.getElementById("camp-ai-data");

  if (!template) return;

  const activeId = template.id.replace(/^camp-/, "");
  const title = template.dataset.title || "";
  const category = template.dataset.category || "";

  document.title = `${title} | Udefined Tech Academy`;
  document.getElementById("campTitle").textContent = title;
  document.getElementById("campCategory").textContent = category;

  // ปุ่ม "สมัครเข้าร่วมค่ายนี้" → ไปหน้าสมัครพร้อมเลือกค่ายให้อัตโนมัติ
  const registerLink = document.getElementById("campRegisterLink");
  if (registerLink) {
    registerLink.href = `register.html?camp=${encodeURIComponent(activeId)}`;
  }

  const content = template.content.cloneNode(true);

  // เนื้อหาบทความของค่าย
  const articleBody = document.getElementById("campArticleBody");
  const contentSource = content.querySelector(".content-source");
  if (contentSource) {
    articleBody.replaceChildren(...contentSource.children);
  }

  // สไลด์รูปภาพและจุดเลือกภาพ
  const gallery = document.getElementById("campGalleryTrack");
  const dots = document.getElementById("campGalleryDots");
  const images = content.querySelectorAll(".slides-source img");
  let activeIndex = 0;

  gallery.replaceChildren();
  dots.replaceChildren();

  images.forEach((img, index) => {
    const slide = document.createElement("div");
    slide.className = "camp-gallery-slide";
    slide.dataset.theme = String(index % 4);
    slide.setAttribute("aria-label", `ภาพกิจกรรม ${index + 1}: ${img.alt || title}`);

    img.className = "camp-gallery-image";
    img.loading = index === 0 ? "eager" : "lazy";
    slide.appendChild(img);
    gallery.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "camp-gallery-dot";
    dot.setAttribute("aria-label", `แสดงภาพที่ ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dots.appendChild(dot);
  });

  const slides = Array.from(gallery.children);
  const dotButtons = Array.from(dots.children);

  function showSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeIndex));
    dotButtons.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIndex);
      dot.setAttribute("aria-current", i === activeIndex ? "true" : "false");
    });
  }

  document.getElementById("galleryPrev")?.addEventListener("click", () => showSlide(activeIndex - 1));
  document.getElementById("galleryNext")?.addEventListener("click", () => showSlide(activeIndex + 1));
  showSlide(0);
});
