(function () {
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.hidden = true;
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        toggle.setAttribute("aria-expanded", "false");
        menu.hidden = true;
        toggle.focus();
      }
    });
  }

  var form = document.getElementById("contact-form");
  var success = document.getElementById("form-success");
  var reset = document.getElementById("form-reset");
  if (!form || !success) return;

  function check(input) {
    var error = document.getElementById(input.id + "-error");
    var ok = input.value.trim().length > 0;
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    if (error) error.hidden = ok;
    return ok;
  }

  ["name", "phone"].forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") check(input);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name");
    var phone = document.getElementById("phone");
    var okName = check(name);
    var okPhone = check(phone);
    if (!okName || !okPhone) {
      (okName ? phone : name).focus();
      return;
    }
    var topic = document.getElementById("topic").value;
    document.getElementById("success-detail").textContent =
      name.value.trim() + "，你好。我們已記下你對「" + topic + "」的詢問，會在一個工作天內回覆。";
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  reset.addEventListener("click", function () {
    form.reset();
    ["name", "phone"].forEach(function (id) {
      var input = document.getElementById(id);
      input.removeAttribute("aria-invalid");
      document.getElementById(id + "-error").hidden = true;
    });
    success.hidden = true;
    form.hidden = false;
    document.getElementById("name").focus();
  });
})();
