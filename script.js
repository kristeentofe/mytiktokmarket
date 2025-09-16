    const loginForm = document.getElementById("loginForm");
    const errorMsg = document.getElementById("error");

    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (username === "tope" && password === "123456") {
        // Redirect to market.html
        window.location.href = "market.html";
      } else {
        errorMsg.classList.remove("hidden");
      }
    });