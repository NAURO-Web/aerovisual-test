// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.getElementById("sendBtn");
const hint = document.getElementById("formHint");

btn?.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!message) {
    hint.textContent = "Upiši poruku (lokacija + šta treba + rok).";
    return;
  }

  const subject = encodeURIComponent("Upit — AeroVisual");
  const body = encodeURIComponent(
    `Ime: ${name || "-"}\nTelefon: ${phone || "-"}\n\nPoruka:\n${message}\n`
  );

  window.location.href = `mailto:aerovisual2@gmail.com?subject=${subject}&body=${body}`;
  hint.textContent = "";
});