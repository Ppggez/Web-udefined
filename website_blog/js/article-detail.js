/* =========================================================
   ARTICLE DETAIL PAGE
   แสดงบทความจาก <template id="article-..."> ใน article-detail.html
   ตามพารามิเตอร์ ?article=... ใน URL
   ========================================================= */

// รหัสบทความเดิม (ลิงก์เก่า) → รหัสบทความใหม่
const ARTICLE_ALIASES = {
  ai: "ai-education",
  robotics: "choose-camp",
  python: "future-skills",
  "3d-printing": "mou-sarasas",
  arduino: "coding-award",
  iot: "japan-camp"
};

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("article");
  const articleId = ARTICLE_ALIASES[requestedId] || requestedId;
  const template = articleId ? document.getElementById(`article-${articleId}`) : null;

  const category = document.getElementById("articleCategory");
  const subtitle = document.getElementById("articleSubtitle");
  const title = document.getElementById("articleTitle");
  const excerpt = document.getElementById("articleExcerpt");
  const body = document.getElementById("articleBody");
  const breadcrumb = document.getElementById("articleBreadcrumb");
  const imageLabel = document.getElementById("articleImageLabel");
  const imageContainer = document.getElementById("articleImage");

  // ไม่พบบทความ
  if (!template) {
    if (title) title.textContent = "ไม่พบบทความ";
    if (excerpt) excerpt.textContent = "ขออภัย ไม่พบบทความที่คุณกำลังค้นหา";
    if (category) category.textContent = "ARTICLE NOT FOUND";
    if (subtitle) subtitle.textContent = "";
    if (breadcrumb) breadcrumb.textContent = "ไม่พบบทความ";
    if (body) {
      body.innerHTML = `
        <p>บทความนี้อาจไม่มีอยู่ หรือ URL ไม่ถูกต้อง</p>
        <p><a href="index.html#articles">กลับไปยังบทความทั้งหมด</a></p>
      `;
    }
    if (imageContainer) imageContainer.style.display = "none";
    return;
  }

  const data = template.dataset;
  const articleTitle = data.title || "";
  const articleImage = data.image || "";

  if (category) category.textContent = data.category || "";
  if (subtitle) subtitle.textContent = data.subtitle || "";
  if (title) title.textContent = articleTitle;
  if (excerpt) excerpt.textContent = data.excerpt || "";
  if (breadcrumb) breadcrumb.textContent = articleTitle;
  if (imageLabel) imageLabel.textContent = data.category || "";

  // เนื้อหา HTML ของบทความ
  if (body) {
    body.replaceChildren(template.content.cloneNode(true));
  }

  // รูปภาพหลักของบทความ
  if (imageContainer && articleImage) {
    imageContainer.style.display = "flex";
    imageContainer.style.backgroundImage = `url("${articleImage}")`;
    imageContainer.style.backgroundSize = "cover";
    imageContainer.style.backgroundPosition = "center";
    imageContainer.style.backgroundRepeat = "no-repeat";
    imageContainer.dataset.article = articleId;
    imageContainer.classList.add("has-image");

    const testImage = new Image();
    testImage.onerror = () => {
      console.error("ไม่พบรูปภาพบทความ:", articleImage);
      imageContainer.style.backgroundImage = "none";
      imageContainer.classList.remove("has-image");
    };
    testImage.src = articleImage;
  }

  document.title = `${articleTitle} | Udefined Tech Academy`;
});
