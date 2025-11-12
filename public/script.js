const suhuEl = document.getElementById("suhu");
const kelembapanEl = document.getElementById("kelembapan");
const ldrEl = document.getElementById("ldr");
const statusEl = document.getElementById("status");

async function updateData() {
  try {
    const res = await fetch(`/api/sensor?time=${Date.now()}`); //data dari server
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json(); //parsing JSON

    suhuEl.textContent = 
      data.suhu !== undefined ? `${data.suhu.toFixed(1)} °C` : "-- °C";
    kelembapanEl.textContent =
      data.kelembapan !== undefined
        ? `${data.kelembapan.toFixed(1)} %`
        : "-- %";
    ldrEl.textContent =
      data.ldr_persen !== undefined
        ? `${data.ldr_persen.toFixed(1)} %`
        : "-- %";
  } catch (err) { 
    console.warn("⚠️ Gagal ambil data sensor:", err.message);
    suhuEl.textContent = "-- °C";
    kelembapanEl.textContent = "-- %";
    ldrEl.textContent = "-- %";
  }
}

// 🔁 Update data 2 detik sekali
updateData();
setInterval(updateData, 2000);

// 🔘 Tombol ON
document.getElementById("onBtn").onclick = async () => {
  try {
    const res = await fetch(`/api/pompa/ON?time=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    statusEl.textContent = data.status || "ON";
    statusEl.style.color = "green";
  } catch (err) {
    console.error("Gagal kirim ON:", err.message);
  }
};

// 🔘 Tombol OFF
document.getElementById("offBtn").onclick = async () => {
  try {
    const res = await fetch(`/api/pompa/OFF?time=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    statusEl.textContent = data.status || "OFF";
    statusEl.style.color = "red";
  } catch (err) {
    console.error("Gagal kirim OFF:", err.message);
  }
};
