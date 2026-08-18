const menuButton = document.getElementById("menuButton");
    const navLinks = document.getElementById("navLinks");

    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      menuButton.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
      });
    });

    document.getElementById("year").textContent = new Date().getFullYear();
