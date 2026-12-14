"use strict";



function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open menu");
  };

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}




function initTabs() {
  document.querySelectorAll('[data-js="tabs"]').forEach((tabsBlock) => {
    const tabs = tabsBlock.querySelectorAll("[data-tab]");
    const panels = tabsBlock.querySelectorAll("[data-panel]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          panel.hidden = panel.dataset.panel !== target;
        });
      });
    });
  });
}




function initAccordion() {
  document.querySelectorAll('[data-js="accordion"]').forEach((accordion) => {
    const buttons = accordion.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const content = item.querySelector("[data-accordion-content]");
        const willOpen = button.getAttribute("aria-expanded") !== "true";

        buttons.forEach((otherButton) => {
          const otherItem = otherButton.closest(".accordion-item");
          otherButton.setAttribute("aria-expanded", "false");
          otherItem.classList.remove("is-open");
          otherItem.querySelector("[data-accordion-content]").hidden = true;
        });

        if (willOpen) {
          button.setAttribute("aria-expanded", "true");
          item.classList.add("is-open");
          content.hidden = false;
        }
      });
    });
  });
}




function initSlider() {
  document.querySelectorAll('[data-js="slider"]').forEach((slider) => {
    const slides = slider.querySelectorAll("[data-slide]");
    const prevButton = slider.querySelector("[data-slider-prev]");
    const nextButton = slider.querySelector("[data-slider-next]");
    const status = slider.querySelector("[data-slider-status]");
    if (!slides.length || !prevButton || !nextButton) return;

    let currentIndex = 0;

    const showSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === currentIndex);
      });

      if (status) {
        status.textContent = `Product ${currentIndex + 1} of ${slides.length}`;
      }
    };

    prevButton.addEventListener("click", () => showSlide(currentIndex - 1));
    nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
    showSlide(currentIndex);
  });
}




function initModal() {
  const modal = document.querySelector("[data-modal]");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButton = document.querySelector("[data-modal-close]")
;
  if (!modal || !closeButton) return;

  let lastFocusedElement = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastFocusedElement = button;
      modal.showModal();
    });
  });

  closeButton.addEventListener("click", () => modal.close());



  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });



  modal.addEventListener("close", () => {
    if (lastFocusedElement) lastFocusedElement.focus();
  });
}



function initForms() {
  document.querySelectorAll('[data-js="form"]').forEach((form) => {
    const message = form.querySelector("[data-form-message]");
    if (!message) return;

    const field = form.querySelector(".newsletter__field");

    const showMessage = (text, type) => {
      message.classList.remove("is-error", "is-success");
      message.classList.add(type);
      message.textContent = text;
      if (field) field.classList.toggle("is-error", type === "is-error");
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const emailInput = form.elements.email;
      const passwordInput = form.elements.password; // есть только у формы входа
      const email = emailInput.value.trim();
      const isEmailValid = email.includes("@") && email.includes(".");

      if (!email || (passwordInput && !passwordInput.value)) {
        showMessage(
          passwordInput ? "Please fill in all fields." : "Please enter your email.",
          "is-error"
        );
        return;
      }

      if (!isEmailValid) {
        showMessage("Please enter a valid email.", "is-error");
        return;
      }

      if (passwordInput && passwordInput.value.length < 6) {
        showMessage("Password must be at least 6 characters.", "is-error");
        return;
      }

      showMessage(form.dataset.success, "is-success");
      form.reset();
    });
  });
}



function initCookie() {
  const notice = document.querySelector("[data-cookie]");
  const acceptButton = document.querySelector("[data-cookie-accept]");
  if (!notice || !acceptButton) return;

  acceptButton.addEventListener("click", () => {
    notice.hidden = true;
  });
}

initMenu();
initTabs();
initAccordion();
initSlider();
initModal();
initForms();
initCookie();