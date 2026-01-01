(function () {
  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "Close" : "Menu";
    });
  }

  // Contact form mailto fallback
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = encodeURIComponent(document.getElementById("name").value.trim());
      var email = encodeURIComponent(document.getElementById("email").value.trim());
      var phone = encodeURIComponent(document.getElementById("phone").value.trim());
      var location = encodeURIComponent(document.getElementById("location").value.trim());
      var message = encodeURIComponent(document.getElementById("message").value.trim());

      var subject = encodeURIComponent("SummitStay Management Quote Request");
      var body =
        "Name: " + name + "%0D%0A" +
        "Email: " + email + "%0D%0A" +
        "Phone: " + phone + "%0D%0A" +
        "Location: " + location + "%0D%0A%0D%0A" +
        "Goals/Notes:%0D%0A" + message;

      // Replace with your real inbox
      window.location.href = "mailto:hello@summitstaymanagement.com?subject=" + subject + "&body=" + body;
    });
  }
})();
