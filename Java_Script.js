let WOS_0 = [];

fetch("WOS_0.json")
    .then(response => response.json())
    .then(data => {
        WOS_0 = data;
        console.log("Data berhasil dimuat");
    })
    .catch(error => console.error(error));

function cekNomorRangka() {

    let nomor = document.getElementById("vin").value.trim().toUpperCase();
    let hasil = document.getElementById("hasil");

    if (nomor === "") {
        hasil.innerHTML = "Masukkan Nomor Rangka";
        hasil.style.color = "orange";
        return;
    }

    // Cari berdasarkan Frame No
    const data = WOS_0.find(item => item["Frame No"] === nomor);

    if (data) {

        hasil.innerHTML = `
            <div style="color:green">
                <h3>✅ Nomor Rangka Ditemukan</h3>

                 <table>
       <b>Dealer :</b> ${data["Nama Dealer"]}<br>
        <b>Kode Dealer :</b> ${data["Kode Dealer"]}<br>
        <b>Tanggal Claim :</b> ${data["Claim Date"]}<br>
        <b>Engine No :</b> ${data["Engine No"]}<br>
        <b>Kategori :</b> ${data["Kategori WOS"]}
            </div>
        `;

    } else {

        hasil.innerHTML = `
            <div style="color:red">
                ❌ Nomor Rangka Tidak Ditemukan
            </div>
        `;

    }

}