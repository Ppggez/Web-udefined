
/* =========================================================
   UDEFINED TECH ACADEMY
   QUOTATION FORM — GOOGLE SHEETS
   ========================================================= */

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxeEf5qsnZ3xI8f2ceW229IDEQ8vzlqLDJB6o9wspjieyJmUpuVcWrn7yctQFlIOy4Pqg/exec";


document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("quotationForm");
  const submitButton = document.getElementById("quotationSubmit");
  const formStatus = document.getElementById("formStatus");

  if (!form || !submitButton || !formStatus) {
    console.error("[Quotation] Form elements not found.");
    return;
  }

  // ชื่อ Field ต้องตรงกับ Apps Script
  const FIELD_NAMES = [
    "firstName",
    "lastName",
    "school",
    "affiliatedSchool",
    "email",
    "lineId",
    "phone",
    "address",
    "activityDetails",
    "objectives",
    "activityContent",
    "activityPatterns",
    "eventPlace",
    "eventDays",
    "students",
    "gradeLevel",
    "budgetModel",
    "lecturer",
    "approximateBudget",
    "specialOffer"
  ];

  // ช่องที่ต้องกรอกตาม HTML จริง
  const REQUIRED_FIELDS = [
    "firstName",
    "lastName",
    "school",
    "affiliatedSchool",
    "email",
    "phone",
    "activityDetails",
    "objectives",
    "activityContent",
    "activityPatterns",
    "eventPlace",
    "eventDays",
    "students",
    "gradeLevel",
    "budgetModel",
    "lecturer",
    "approximateBudget",
    "specialOffer"
  ];

  let isSubmitting = false;

  // =======================================================
  // STATUS
  // =======================================================

  // type: "loading" | "success" | "error" (สไตล์อยู่ใน style.css ผ่าน data-state)
  function setStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.dataset.state = type === "loading" ? "info" : type;
  }

  // =======================================================
  // COLLECT DATA
  // =======================================================

  function collectData() {
    const formData = new FormData(form);
    const data = {};

    FIELD_NAMES.forEach((field) => {
      data[field] = String(
        formData.get(field) ?? ""
      ).trim();
    });

    return data;
  }

  // =======================================================
  // VALIDATE
  // =======================================================

  function validateData(data) {

    const missing = REQUIRED_FIELDS.filter(
      field => !data[field]
    );

    if (missing.length > 0) {
      setStatus(
        "กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบถ้วน",
        "error"
      );

      const firstField = form.elements.namedItem(missing[0]);

      if (firstField && typeof firstField.focus === "function") {
        firstField.focus();
      } else if (firstField && firstField.length) {
        firstField[0].focus();
      }

      return false;
    }

    return true;
  }

  // =======================================================
  // SEND TO GOOGLE APPS SCRIPT
  // =======================================================

  async function sendData(data) {

    const params = new URLSearchParams();

    FIELD_NAMES.forEach(field => {
      params.append(field, data[field]);
    });

    return fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: params
    });
  }

  // =======================================================
  // SUBMIT FORM
  // =======================================================

  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (isSubmitting) return;

    if (!form.reportValidity()) return;

    const data = collectData();

    if (!validateData(data)) return;

    isSubmitting = true;

    const originalText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.innerHTML = "กำลังส่งข้อมูล...";

    setStatus(
      "กำลังส่งคำขอ กรุณารอสักครู่",
      "loading"
    );

    try {

      await sendData(data);

      // หมายเหตุ: โหมด no-cors อ่านผลตอบกลับจาก Apps Script ไม่ได้
      // ผู้ดูแลควรตรวจข้อมูลใน Google Sheets เป็นระยะ

      setStatus(
        "ส่งคำขอใบเสนอราคาเรียบร้อยแล้ว ทีมงานจะติดต่อกลับโดยเร็วที่สุด",
        "success"
      );

      form.reset();

    } catch (error) {

      console.error(
        "[Quotation] Submission error:",
        error
      );

      setStatus(
        "ไม่สามารถส่งข้อมูลได้ กรุณาตรวจสอบอินเทอร์เน็ต",
        "error"
      );

    } finally {

      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.innerHTML = originalText;

    }

  });

  console.log(
    "[Quotation] Udefined Quotation Form Ready!"
  );

});
