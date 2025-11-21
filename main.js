// ========== QR GENERATOR ========== //
const qrContentInput = document.getElementById("qr-content");
const generateBtn = document.getElementById("generate-btn");
const qrCodeContainer = document.getElementById("qr-code");
const clearBtn = document.getElementById("btn-clear");

let qrCodeInstance = null;

function clearGenerated() {
  qrCodeContainer.innerHTML = "";
  qrCodeInstance = null;
}

function generateQrCode(text) {
  if (!text.trim()) {
    Swal.fire({ icon: "warning", text: "Please enter QR content." });
    return;
  }

  clearGenerated();

  qrCodeInstance = new QRCode(qrCodeContainer, {
    text,
    width: 256,
    height: 256,
    colorDark: "#000",
    colorLight: "#fff",
    correctLevel: QRCode.CorrectLevel.H,
  });
}

generateBtn.addEventListener("click", () => {
  generateQrCode(qrContentInput.value);
});

clearBtn.addEventListener("click", () => {
  clearGenerated();
  Swal.fire({ icon: "success", text: "QR cleared." });
});

// ========== QR SCANNER ========== //
const html5QrCode = new Html5Qrcode("my-qr-reader");
const cameraSelect = document.getElementById("camera-select");
const startBtn = document.getElementById("btn-start");
const stopBtn = document.getElementById("btn-stop");
const scanNowBtn = document.getElementById("btn-scan-now");

let currentCamera = null;
let scannerRunning = false;

async function listCameras() {
  const cameras = await Html5Qrcode.getCameras();
  cameraSelect.innerHTML = "";

  cameras.forEach(cam => {
    const opt = document.createElement("option");
    opt.value = cam.id;
    opt.textContent = cam.label || cam.id;
    cameraSelect.appendChild(opt);
  });

  currentCamera = cameraSelect.value;
}

async function startScanner() {
  if (scannerRunning) return;
  await listCameras();

  const config = { fps: 10, qrbox: 250 };

  html5QrCode.start(
    currentCamera,
    config,
    (decodedText) => {
      html5QrCode.stop();
      scannerRunning = false;

      Swal.fire({
        title: "QR Detected",
        icon: "success",
        html: `<b>${decodedText}</b>`,
      });
    }
  );

  scannerRunning = true;
}

async function stopScanner() {
  if (!scannerRunning) return;
  await html5QrCode.stop();
  scannerRunning = false;
  Swal.fire({ icon: "info", text: "Scanner stopped." });
}

startBtn.addEventListener("click", startScanner);
stopBtn.addEventListener("click", stopScanner);
scanNowBtn.addEventListener("click", startScanner);

cameraSelect.addEventListener("change", (e) => {
  currentCamera = e.target.value;
});

listCameras();
