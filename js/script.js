document.addEventListener("DOMContentLoaded", () => {
  const greet = document.getElementById("greeting");
  if (greet) {
    greet.textContent = "Halo, Customer Tercinta";
  }
});

const form = document.getElementById("contactForm");
const output = document.getElementById("output");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const tgl = document.getElementById("tgl").value;
    const gender = document.querySelector("input[name='gender']:checked")?.value || "Tidak dipilih";
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !tgl || !pesan) {
      alert("Harap isi semua data dengan lengkap!");
      return;
    }

    // Format tanggal lebih manusiawi
    const tglFormatted = new Date(tgl).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });

    output.innerHTML = `
      <h3>📋 Data Anda</h3>
      <p><strong>Nama:</strong> ${nama}</p>
      <p><strong>Tanggal Lahir:</strong> ${tglFormatted}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${pesan}</p>
    `;
  });
}
