function konversiSuhu() {
    const suhu = parseFloat(document.getElementById("suhu").value);
    const jenis = document.getElementById("konversi").value;

    let hasil = "";

    if (isNaN(suhu)) {
        document.getElementById("hasil").innerText = "Masukkan angka!";
        return;
    }

    switch (jenis) {
        case "cf":
            hasil = (suhu * 9) / 5 + 32;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °C = ${hasil.toFixed(2)} °F`;
            break;
        case "cr":
            hasil = (suhu * 4) / 5;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °C = ${hasil.toFixed(2)} °R`;
            break;
        case "fc":
            hasil = ((suhu - 32) * 5) / 9;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °F = ${hasil.toFixed(2)} °C`;
            break;
        case "fr":
            hasil = ((suhu - 32) * 4) / 9;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °F = ${hasil.toFixed(2)} °R`;
            break;
        case "rc":
            hasil = (suhu * 5) / 4;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °R = ${hasil.toFixed(2)} °C`;
            break;
        case "rf":
            hasil = (suhu * 9) / 4 + 32;
            document.getElementById(
                "hasil"
            ).innerText = `${suhu} °R = ${hasil.toFixed(2)} °F`;
            break;
        default:
            document.getElementById("hasil").innerText =
                "Jenis konversi tidak dikenali!";
    }
}
