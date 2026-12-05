(function () {
  var form = document.querySelector("[data-demo-form]");
  if (!form) return;

  var notice = form.querySelector("[data-form-notice]");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.elements.name;
    var phone = form.elements.phone;
    if (name) name.removeAttribute("aria-invalid");
    if (phone) phone.removeAttribute("aria-invalid");

    if (name && name.value.trim() === "") {
      name.setAttribute("aria-invalid", "true");
      name.focus();
      if (notice) {
        notice.hidden = false;
        notice.textContent = "Напишите имя. Без него даже заглушка не показывается.";
      }
      return;
    }

    if (phone && phone.value.trim() === "") {
      phone.setAttribute("aria-invalid", "true");
      phone.focus();
      if (notice) {
        notice.hidden = false;
        notice.textContent = "Напишите телефон. Без него даже заглушка не показывается.";
      }
      return;
    }

    /*
      Хук готового сайта. Сейчас он пустой специально.

      Соберите payload из FormData и отправьте его СВОИМ обработчиком:
      - Telegram-бот: секрет хранить на сервере, не в этом файле;
      - или письмо через свою почтовую точку.

      Не подключайте Tuqo, Formspree, Web3Forms и другие конструкторы форм.
      Пока хук пустой, форма только показывает демо-сообщение.
    */
    var payload = Object.fromEntries(new FormData(form).entries());
    void payload;

    if (!notice) return;
    notice.hidden = false;
    notice.textContent = "Это демо. Сообщение никуда не ушло — ни в Telegram, ни на почту.";
  });
})();
