 // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Simple contact form handler
    document.getElementById('contactForm').addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('formStatus').textContent = "Thank you for contacting me!";
      this.reset();
    });
