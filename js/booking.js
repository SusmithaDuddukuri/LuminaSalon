// Lumina Salon - Booking Wizard Logic
// Depends on app.js being loaded first

(function () {
  "use strict";

  let state = {
    step: 1,
    selectedServices: [],
    selectedStylistId: null,
    selectedDate: null,
    selectedTime: null,
    client: {
      name: "",
      email: "",
      phone: "",
      notes: ""
    }
  };

  const TOTAL_STEPS = 5;
  let stepEls = [];
  let progressBar = null;
  let stepIndicator = null;

  function initBooking() {
    if (!document.getElementById("booking-wizard")) return;

    // Pre-fill from logged-in user
    const user = window.Lumina.getCurrentUser();
    if (user) {
      state.client.name = user.name || "";
      state.client.email = user.email || "";
      state.client.phone = user.phone || "";
      const nameEl = document.getElementById("client-name");
      const emailEl = document.getElementById("client-email");
      const phoneEl = document.getElementById("client-phone");
      if (nameEl) nameEl.value = state.client.name;
      if (emailEl) emailEl.value = state.client.email;
      if (phoneEl) phoneEl.value = state.client.phone;
    }

    stepEls = Array.from(document.querySelectorAll("[data-step]"));
    progressBar = document.getElementById("progress-bar");
    stepIndicator = document.getElementById("step-indicator");

    renderServices();
    renderStylists();
    setupDatePicker();
    bindEvents();
    goToStep(1);
    updateSummary();
  }

  function bindEvents() {
    document.getElementById("btn-next")?.addEventListener("click", handleNext);
    document.getElementById("btn-prev")?.addEventListener("click", handlePrev);
    document.getElementById("btn-confirm")?.addEventListener("click", handleConfirm);

    document.getElementById("services-list")?.addEventListener("change", (e) => {
      if (e.target.matches('input[type="checkbox"][data-service-id]')) {
        const id = e.target.dataset.serviceId;
        if (e.target.checked) {
          if (!state.selectedServices.includes(id)) state.selectedServices.push(id);
        } else {
          state.selectedServices = state.selectedServices.filter(s => s !== id);
        }
        updateSummary();
        validateCurrentStep();
      }
    });

    document.getElementById("stylists-list")?.addEventListener("change", (e) => {
      if (e.target.matches('input[type="radio"][name="stylist"]')) {
        state.selectedStylistId = e.target.value;
        updateSummary();
        if (state.selectedDate) renderTimeSlots();
        validateCurrentStep();
      }
    });

    document.getElementById("booking-date")?.addEventListener("change", (e) => {
      state.selectedDate = e.target.value;
      state.selectedTime = null;
      renderTimeSlots();
      updateSummary();
      validateCurrentStep();
    });

    document.getElementById("time-slots")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-time]");
      if (!btn || btn.disabled) return;
      document.querySelectorAll("[data-time]").forEach(b => {
        b.classList.remove("ring-2", "ring-rose-500", "bg-rose-50");
      });
      btn.classList.add("ring-2", "ring-rose-500", "bg-rose-50");
      state.selectedTime = btn.dataset.time;
      updateSummary();
      validateCurrentStep();
    });

    ["client-name", "client-email", "client-phone", "client-notes"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", (e) => {
        const key = id.replace("client-", "");
        state.client[key] = e.target.value.trim();
        validateCurrentStep();
      });
    });
  }

  function renderServices() {
    const container = document.getElementById("services-list");
    if (!container) return;
    const categories = window.Lumina.getCategories();
    let html = "";
    categories.forEach(cat => {
      const services = window.Lumina.getCategoryServices(cat);
      html += `
        <div class="mb-8">
          <h3 class="text-lg font-semibold text-rose-900 mb-3 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-rose-400"></span>
            ${cat}
          </h3>
          <div class="grid gap-3 sm:grid-cols-2">
            ${services.map(s => `
              <label class="service-card flex items-start gap-3 p-4 rounded-xl border border-rose-100 bg-white hover:border-rose-300 hover:shadow-md transition cursor-pointer">
                <input type="checkbox" data-service-id="${s.id}" class="mt-1 w-4 h-4 text-rose-600 rounded focus:ring-rose-500">
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-start gap-2">
                    <span class="font-medium text-gray-900">${s.name}</span>
                    <span class="font-semibold text-rose-700 whitespace-nowrap">${window.Lumina.formatPrice(s.price)}</span>
                  </div>
                  <p class="text-sm text-gray-500 mt-0.5">${window.Lumina.formatDuration(s.duration)}</p>
                  <p class="text-xs text-gray-400 mt-1 line-clamp-2">${s.description}</p>
                </div>
              </label>
            `).join("")}
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  function renderStylists() {
    const container = document.getElementById("stylists-list");
    if (!container) return;
    container.innerHTML = window.Lumina.STYLISTS.map(st => `
      <label class="stylist-card flex items-center gap-4 p-4 rounded-xl border border-rose-100 bg-white hover:border-rose-300 hover:shadow-md transition cursor-pointer">
        <input type="radio" name="stylist" value="${st.id}" class="w-4 h-4 text-rose-600 focus:ring-rose-500">
        <div class="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center overflow-hidden flex-shrink-0">
          ${st.image
            ? `<img src="${st.image}" alt="${st.name}" class="w-full h-full object-cover" loading="lazy" onerror="this.parentElement.innerHTML='✨'">`
            : `<span class="text-2xl">✨</span>`
          }
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-medium text-gray-900">${st.name}</div>
          <div class="text-sm text-rose-600">${st.title}</div>
          <div class="text-xs text-gray-500 mt-0.5">${st.specialties.join(" · ")} · ★ ${st.rating}</div>
        </div>
      </label>
    `).join("");
  }

  function setupDatePicker() {
    const input = document.getElementById("booking-date");
    if (!input) return;
    const today = new Date();
    const max = new Date();
    max.setDate(today.getDate() + 60);
    input.min = today.toISOString().split("T")[0];
    input.max = max.toISOString().split("T")[0];
  }

  function renderTimeSlots() {
    const container = document.getElementById("time-slots");
    if (!container || !state.selectedDate) {
      if (container) container.innerHTML = `<p class="text-gray-500 text-sm">Select a date to see available times.</p>`;
      return;
    }
    const duration = state.selectedServices.reduce((sum, id) => {
      const s = window.Lumina.getServiceById(id);
      return sum + (s ? s.duration : 0);
    }, 0) || 30;
    const slots = window.Lumina.getAvailableSlots(state.selectedDate, state.selectedStylistId, duration);
    if (slots.length === 0) {
      container.innerHTML = `<p class="text-amber-600 text-sm">No available slots on this day. Please choose another date.</p>`;
      return;
    }
    container.innerHTML = `
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        ${slots.map(t => `
          <button type="button" data-time="${t}"
            class="px-3 py-2.5 text-sm font-medium rounded-lg border border-rose-200 text-gray-700 hover:bg-rose-50 hover:border-rose-400 transition focus:outline-none focus:ring-2 focus:ring-rose-500">
            ${t}
          </button>
        `).join("")}
      </div>
    `;
  }

  function updateSummary() {
    const el = document.getElementById("booking-summary");
    if (!el) return;
    const services = state.selectedServices.map(id => window.Lumina.getServiceById(id)).filter(Boolean);
    const stylist = state.selectedStylistId ? window.Lumina.getStylistById(state.selectedStylistId) : null;
    const totalPrice = services.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = services.reduce((sum, s) => sum + s.duration, 0);
    el.innerHTML = `
      <div class="space-y-3 text-sm">
        <div>
          <span class="text-gray-500">Services:</span>
          <div class="mt-1 font-medium text-gray-900">
            ${services.length ? services.map(s => s.name).join(", ") : "None selected"}
          </div>
        </div>
        <div>
          <span class="text-gray-500">Stylist:</span>
          <div class="mt-1 font-medium text-gray-900">${stylist ? stylist.name : "Not selected"}</div>
        </div>
        <div>
          <span class="text-gray-500">Date & Time:</span>
          <div class="mt-1 font-medium text-gray-900">
            ${state.selectedDate || "—"} ${state.selectedTime ? "at " + state.selectedTime : ""}
          </div>
        </div>
        <div class="pt-2 border-t border-rose-100 flex justify-between items-center">
          <span class="text-gray-500">Total:</span>
          <span class="text-xl font-bold text-rose-700">${window.Lumina.formatPrice(totalPrice)}</span>
        </div>
        <div class="text-xs text-gray-400">${totalDuration ? window.Lumina.formatDuration(totalDuration) + " total" : ""}</div>
      </div>
    `;
  }

  function validateCurrentStep() {
    const nextBtn = document.getElementById("btn-next");
    const confirmBtn = document.getElementById("btn-confirm");
    let valid = false;
    switch (state.step) {
      case 1:
        valid = state.selectedServices.length > 0;
        break;
      case 2:
        valid = !!state.selectedStylistId;
        break;
      case 3:
        valid = !!state.selectedDate && !!state.selectedTime;
        break;
      case 4:
        valid = state.client.name.length >= 2 &&
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.client.email) &&
                state.client.phone.replace(/\D/g, "").length >= 8;
        break;
      case 5:
        valid = true;
        break;
    }
    if (nextBtn) {
      nextBtn.disabled = !valid;
      nextBtn.classList.toggle("opacity-50", !valid);
      nextBtn.classList.toggle("cursor-not-allowed", !valid);
    }
    if (confirmBtn) confirmBtn.disabled = !valid;
    return valid;
  }

  function goToStep(n) {
    state.step = Math.max(1, Math.min(TOTAL_STEPS, n));
    stepEls.forEach(el => {
      const step = parseInt(el.dataset.step, 10);
      el.classList.toggle("hidden", step !== state.step);
    });
    if (progressBar) {
      const pct = ((state.step - 1) / (TOTAL_STEPS - 1)) * 100;
      progressBar.style.width = pct + "%";
    }
    if (stepIndicator) {
      stepIndicator.textContent = `Step ${state.step} of ${TOTAL_STEPS}`;
    }
    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");
    const confirmBtn = document.getElementById("btn-confirm");
    if (prevBtn) prevBtn.classList.toggle("invisible", state.step === 1);
    if (nextBtn) nextBtn.classList.toggle("hidden", state.step === TOTAL_STEPS);
    if (confirmBtn) confirmBtn.classList.toggle("hidden", state.step !== TOTAL_STEPS);
    if (state.step === 5) renderReview();
    validateCurrentStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReview() {
    const el = document.getElementById("review-content");
    if (!el) return;
    const services = state.selectedServices.map(id => window.Lumina.getServiceById(id)).filter(Boolean);
    const stylist = window.Lumina.getStylistById(state.selectedStylistId);
    const totalPrice = services.reduce((sum, s) => sum + s.price, 0);
    el.innerHTML = `
      <div class="space-y-4">
        <div class="bg-rose-50 rounded-xl p-4">
          <h4 class="font-semibold text-rose-900 mb-2">Appointment Details</h4>
          <ul class="space-y-1 text-sm text-gray-700">
            <li><strong>Services:</strong> ${services.map(s => s.name).join(", ")}</li>
            <li><strong>Stylist:</strong> ${stylist?.name || "—"}</li>
            <li><strong>Date:</strong> ${state.selectedDate}</li>
            <li><strong>Time:</strong> ${state.selectedTime}</li>
            <li><strong>Estimated Total:</strong> ${window.Lumina.formatPrice(totalPrice)}</li>
          </ul>
        </div>
        <div class="bg-white border border-rose-100 rounded-xl p-4">
          <h4 class="font-semibold text-gray-900 mb-2">Your Information</h4>
          <ul class="space-y-1 text-sm text-gray-700">
            <li><strong>Name:</strong> ${window.Lumina.escapeHtml(state.client.name)}</li>
            <li><strong>Email:</strong> ${window.Lumina.escapeHtml(state.client.email)}</li>
            <li><strong>Phone:</strong> ${window.Lumina.escapeHtml(state.client.phone)}</li>
            ${state.client.notes ? `<li><strong>Notes:</strong> ${window.Lumina.escapeHtml(state.client.notes)}</li>` : ""}
          </ul>
        </div>
        <p class="text-xs text-gray-500">By confirming you agree to our cancellation policy (24h notice required). Your booking will be saved to this browser and linked to your account if signed in.</p>
      </div>
    `;
  }

  function handleNext() {
    if (!validateCurrentStep()) return;
    goToStep(state.step + 1);
  }

  function handlePrev() {
    goToStep(state.step - 1);
  }

  function handleConfirm() {
    if (!validateCurrentStep()) return;

    const services = state.selectedServices.map(id => window.Lumina.getServiceById(id)).filter(Boolean);
    const stylist = window.Lumina.getStylistById(state.selectedStylistId);
    if (!stylist || !services.length) {
      alert("Something went wrong. Please go back and re-select services and stylist.");
      return;
    }
    const totalPrice = services.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = services.reduce((sum, s) => sum + s.duration, 0);

    const booking = {
      id: window.Lumina.generateBookingId(),
      createdAt: new Date().toISOString(),
      services: services.map(s => ({ id: s.id, name: s.name, price: s.price, duration: s.duration })),
      stylistId: stylist.id,
      stylistName: stylist.name,
      date: state.selectedDate,
      time: state.selectedTime,
      client: {
        name: state.client.name,
        email: state.client.email.toLowerCase(),
        phone: state.client.phone,
        notes: state.client.notes
      },
      totalPrice,
      totalDuration,
      status: "confirmed"
    };

    const saved = window.Lumina.addBooking(booking);
    if (!saved) {
      alert("Failed to save booking. Please try again or check browser storage settings.");
      return;
    }

    // Debug log
    console.log("Booking saved:", booking);
    console.log("All bookings now:", window.Lumina.getAllBookings());

    showSuccessModal(booking);
  }

  function showSuccessModal(booking) {
    const modal = document.getElementById("success-modal");
    const content = document.getElementById("success-content");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="text-center">
        <div class="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
        <p class="text-gray-600 mb-4">Your appointment has been successfully booked and saved.</p>
        <div class="bg-rose-50 rounded-lg p-4 text-left text-sm mb-6">
          <p><strong>Booking ID:</strong> ${booking.id}</p>
          <p><strong>Date:</strong> ${booking.date} at ${booking.time}</p>
          <p><strong>Stylist:</strong> ${booking.stylistName}</p>
          <p><strong>Total:</strong> ${window.Lumina.formatPrice(booking.totalPrice)}</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="my-bookings.html" class="inline-flex justify-center px-5 py-2.5 rounded-lg bg-rose-600 text-white font-medium hover:bg-rose-700 transition">View My Bookings</a>
          <button type="button" id="close-success" class="inline-flex justify-center px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition">Book Another</button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    document.getElementById("close-success")?.addEventListener("click", () => {
      modal.classList.add("hidden");
      // Reset wizard
      state = {
        step: 1,
        selectedServices: [],
        selectedStylistId: null,
        selectedDate: null,
        selectedTime: null,
        client: { name: "", email: "", phone: "", notes: "" }
      };
      const user = window.Lumina.getCurrentUser();
      if (user) {
        state.client.name = user.name || "";
        state.client.email = user.email || "";
        state.client.phone = user.phone || "";
      }
      document.querySelectorAll('input[type="checkbox"][data-service-id]').forEach(c => c.checked = false);
      document.querySelectorAll('input[name="stylist"]').forEach(r => r.checked = false);
      const dateInput = document.getElementById("booking-date");
      if (dateInput) dateInput.value = "";
      ["client-name", "client-email", "client-phone", "client-notes"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = state.client[id.replace("client-", "")] || "";
      });
      goToStep(1);
      updateSummary();
    });
  }

  document.addEventListener("DOMContentLoaded", initBooking);
})();
