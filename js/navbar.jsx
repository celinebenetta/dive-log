document.addEventListener("DOMContentLoaded", () => {
  fetch("components/navbar.html")
    .then(response => {
      console.log("Status:", response.status);
      return response.text();
    })
    .then(html => {
      document.getElementById("navbar-container").innerHTML = html;
    })
    .catch(error => {
      console.error("Navbar error:", error);
    });
});