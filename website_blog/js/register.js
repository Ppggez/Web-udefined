document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // GOOGLE SHEETS CONFIGURATION
  // ==========================================

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbySKHtWRIrTwGm7eGyb1eR2jPnlXjLlZJMijDu5v2E982t2nvhrGhorwLYGNUafO4GEqQ/exec";

  // ==========================================
  // REGISTRATION FORM
  // ==========================================

  const form = document.getElementById("registrationForm");
  const status =
    form?.querySelector("#formStatus") || document.getElementById("formStatus");

  if (!form || !status) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonHTML = submitButton ? submitButton.innerHTML : "";
  let isSubmitting = false;

  function showStatus(message, type) {
    const cssState = type === "info" ? "loading" : type;
    status.textContent = message;
    status.dataset.state = type;
    status.className = `form-status ${cssState}`;
  }

  function setLoading(loading) {
    if (!submitButton) return;
    submitButton.disabled = loading;
    submitButton.innerHTML = loading
      ? "กำลังบันทึกข้อมูล..."
      : originalButtonHTML;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;
    if (!form.reportValidity()) return;

    if (!GOOGLE_SCRIPT_URL.includes("/exec")) {
      showStatus("URL Google Apps Script ไม่ถูกต้อง", "error");
      return;
    }

    const formData = new FormData(form);
    const params = new URLSearchParams();

    formData.forEach((value, key) => {
      params.append(key, String(value).trim());
    });

    // Honeypot ป้องกันบอตเบื้องต้น
    if (!params.has("website")) {
      params.append("website", "");
    }

    // ตรวจสอบช่องที่จำเป็นหลังตัดช่องว่างหัว-ท้าย
    const requiredFields = [
      "studentFirstName",
      "studentLastName",
      "studentEmail",
      "guardianFirstName",
      "guardianLastName",
      "guardianEmail",
      "consent"
    ];

    for (const fieldName of requiredFields) {
      if (!params.get(fieldName)) {
        showStatus("กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบถ้วน", "error");
        const field = form.elements.namedItem(fieldName);
        if (field && typeof field.focus === "function") {
          field.focus();
        }
        return;
      }
    }

    isSubmitting = true;
    setLoading(true);
    showStatus("กำลังบันทึกข้อมูล กรุณารอสักครู่...", "info");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: params,
        signal: controller.signal
      });

      showStatus(
        "ส่งข้อมูลสมัครเรียบร้อยแล้ว ทีมงานจะติดต่อกลับตามข้อมูลที่ให้ไว้",
        "success"
      );
      form.reset();
    } catch (error) {
      const message =
        error?.name === "AbortError"
          ? "การเชื่อมต่อใช้เวลานานเกินไป กรุณาลองส่งใหม่อีกครั้ง"
          : "ไม่สามารถส่งข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต";
      showStatus(message, "error");
    } finally {
      clearTimeout(timeoutId);
      isSubmitting = false;
      setLoading(false);
    }
  });
});