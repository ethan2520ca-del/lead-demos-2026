(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector("#site-nav");
  var menuLabel = document.querySelector("[data-menu-label]");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (menuLabel) {
      menuLabel.textContent = open ? "Закрыть меню" : "Открыть меню";
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  var desktopNav = window.matchMedia("(min-width: 1040px)");
  var onDesktopChange = function (event) {
    if (event.matches) setMenu(false);
  };
  if (desktopNav.addEventListener) {
    desktopNav.addEventListener("change", onDesktopChange);
  }

  var quiz = document.querySelector("[data-quiz]");
  if (quiz) {
    var steps = Array.prototype.slice.call(quiz.querySelectorAll("[data-step]"));
    var progress = quiz.querySelector("[data-quiz-progress]");
    var back = quiz.querySelector("[data-quiz-back]");
    var templateNode = quiz.querySelector("[data-result-template]");
    var resultText = quiz.querySelector("[data-result-text]");
    var resultLink = quiz.querySelector("[data-result-link]");
    var template = templateNode ? templateNode.textContent.trim() : "";

    function showStep(step) {
      steps.forEach(function (el) {
        var active = el.getAttribute("data-step") === String(step);
        el.hidden = !active;
        if (active) el.focus();
      });
      if (progress) {
        progress.textContent = step < 3 ? "Шаг " + step + " из 3" : "Готово · демо";
      }
      if (back) back.hidden = step !== 2;
    }

    quiz.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-choice]");
      if (choice) {
        var stepEl = choice.closest("[data-step]");
        var step = stepEl ? stepEl.getAttribute("data-step") : "";
        if (step === "1") {
          quiz.dataset.pet = choice.getAttribute("data-label") || "";
          showStep(2);
        } else if (step === "2") {
          var pet = quiz.dataset.pet || "питомца";
          var reason = choice.getAttribute("data-label") || "";
          var service = choice.getAttribute("data-service") || "";
          var href = choice.getAttribute("data-href") || "#services";
          if (resultText) {
            resultText.textContent = template
              .replace("{pet}", pet)
              .replace("{reason}", reason)
              .replace("{service}", service);
          }
          if (resultLink) {
            resultLink.href = href;
            resultLink.textContent = "К карточке «" + service + "»";
          }
          showStep(3);
        }
        return;
      }

      if (event.target.closest("[data-quiz-back]")) {
        showStep(1);
        return;
      }

      if (event.target.closest("[data-quiz-restart]")) {
        showStep(1);
      }
    });
  }

  var form = document.querySelector("[data-booking-form]");
  var notice = document.querySelector("[data-form-notice]");
  if (form && notice) {
    var resetting = false;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      resetting = true;
      form.reset();
      resetting = false;
      notice.hidden = false;
      notice.focus();
    });

    form.addEventListener("input", function () {
      if (resetting) return;
      notice.hidden = true;
    });
  }
})();