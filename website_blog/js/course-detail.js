/* =========================================================
   COURSE DETAIL PAGE
   แสดงเนื้อหาคอร์สจาก <template id="course-..."> ใน course-detail.html
   ตามพารามิเตอร์ ?course=... ใน URL  (เช่น course-detail.html?course=coding)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("course") || "coding";

  const template =
    document.getElementById(`course-${requestedId}`) ||
    document.getElementById("course-coding");

  if (!template) return;

  const title = template.dataset.title || "";
  const category = template.dataset.category || "";
  const price = template.dataset.price || "";
  const hours = template.dataset.hours || "";

  document.title = `${title} | Udefined Tech Academy`;
  document.getElementById("courseTitle").textContent = title;
  document.getElementById("courseCategory").textContent = category;

  // แถบข้อมูลใต้ชื่อคอร์ส (ราคา / ชั่วโมง)
  const meta = document.getElementById("courseMeta");
  const metaItems = [];
  if (price) metaItems.push(`<span><small>เริ่มต้น</small> <b>${price}</b></span>`);
  if (hours) metaItems.push(`<span><small>ระยะเวลา</small> <b>${hours}</b></span>`);
  meta.innerHTML = metaItems.join("");
  meta.hidden = metaItems.length === 0;

  const panelPrice = document.getElementById("coursePanelPrice");
  if (panelPrice) panelPrice.textContent = price ? `เริ่มต้น ${price}` : "";

  const content = template.content.cloneNode(true);

  // เนื้อหาคอร์ส
  const articleBody = document.getElementById("courseArticleBody");
  const contentSource = content.querySelector(".content-source");
  if (contentSource) {
    articleBody.replaceChildren(...contentSource.children);
  }

  // สไลด์รูปภาพ + รูปย่อด้านล่าง
  const gallery = document.getElementById("courseGalleryTrack");
  const dots = document.getElementById("courseGalleryDots");
  const thumbs = document.getElementById("courseThumbs");
  const images = Array.from(content.querySelectorAll(".slides-source img"));
  let activeIndex = 0;

  gallery.replaceChildren();
  dots.replaceChildren();
  thumbs.replaceChildren();

  images.forEach((img, index) => {
    const label = img.alt || title;

    // สไลด์ใหญ่
    const slide = document.createElement("div");
    slide.className = "camp-gallery-slide";
    slide.setAttribute("aria-label", `ภาพกิจกรรม ${index + 1}: ${label}`);
    // พื้นหลังเบลอ (รูปเดียวกัน) ให้รูปแนวตั้ง/4:3 ไม่โดนตัด
    const bg = img.cloneNode();
    bg.className = "cd-slide-bg";
    bg.alt = "";
    bg.setAttribute("aria-hidden", "true");
    bg.loading = index === 0 ? "eager" : "lazy";
    slide.appendChild(bg);

    const big = img.cloneNode();
    big.className = "camp-gallery-image";
    big.loading = index === 0 ? "eager" : "lazy";
    slide.appendChild(big);
    gallery.appendChild(slide);

    // จุดเลือกภาพ
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "camp-gallery-dot";
    dot.setAttribute("aria-label", `แสดงภาพที่ ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dots.appendChild(dot);

    // รูปย่อ (กดแล้วเลื่อนขึ้นไปดูภาพใหญ่)
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "cd-thumb";
    thumb.setAttribute("aria-label", `ดูภาพ: ${label}`);
    const small = img.cloneNode();
    small.loading = "lazy";
    thumb.appendChild(small);
    const caption = document.createElement("span");
    caption.textContent = label;
    thumb.appendChild(caption);
    thumb.addEventListener("click", () => {
      showSlide(index);
      document.getElementById("courseGallery").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    thumbs.appendChild(thumb);
  });

  const slides = Array.from(gallery.children);
  const dotButtons = Array.from(dots.children);
  const thumbButtons = Array.from(thumbs.children);

  function showSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeIndex));
    dotButtons.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIndex);
      dot.setAttribute("aria-current", i === activeIndex ? "true" : "false");
    });
    thumbButtons.forEach((t, i) => t.classList.toggle("is-active", i === activeIndex));
  }

  document.getElementById("galleryPrev")?.addEventListener("click", () => showSlide(activeIndex - 1));
  document.getElementById("galleryNext")?.addEventListener("click", () => showSlide(activeIndex + 1));

  // ปัดซ้าย/ขวาบนมือถือ
  let touchX = null;
  const galleryBox = document.getElementById("courseGallery");
  galleryBox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  galleryBox.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showSlide(activeIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  showSlide(0);
});
