// Tampilkan nama di welcome section
const welcomeText = document.getElementById("welcome-text");
const userName = "Galih Radhitya"; // Bisa ganti ini sesuai nama user
welcomeText.textContent = `Hi ${userName}, Welcome To Website`;

function navigateTo(sectionId) {
  const sections = ["home", "profile", "portfolio", "message"];
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section) {
      section.style.display = id === sectionId ? "block" : "none";
    }
  });

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}


// Handle form submission
const form = document.getElementById("messageForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const tanggal = document.getElementById("tanggal").value;
  const gender = document.querySelector("input[name='gender']:checked").value;
  const pesan = document.getElementById("pesan").value;

  const output = `
    <p><strong>Current time:</strong> ${new Date().toString()}</p>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Tanggal Lahir:</strong> ${tanggal}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${pesan}</p>
  `;

  document.getElementById("output").innerHTML = output;
});
