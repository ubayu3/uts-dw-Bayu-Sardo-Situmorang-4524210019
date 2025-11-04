console.log("✅ Halo dari script.js! File berhasil terhubung.");




const inputNama = document.querySelector('#inputNama');
const previewNama = document.querySelector('#previewNama');

console.log(inputNama);
console.log(previewNama);

inputNama.addEventListener('input', function() {
    console.log(" Pengguna mengetik di kolom Nama!");
    const teksInputan = inputNama.value;

    if (teksInputan === "") {
        previewNama.textContent = "Nama Pengguna";
    } else {
        previewNama.textContent = teksInputan;
    }
});



const inputJabatan = document.querySelector('#inputJabatan');
const previewJabatan = document.querySelector('#previewJabatan');

console.log(inputJabatan);
console.log(previewJabatan);

inputJabatan.addEventListener('input', function() {
    console.log(" Pengguna mengetik di kolom Jabatan!");
    const jabatanInputan = inputJabatan.value;

    if (jabatanInputan === "") {
        previewJabatan.textContent = "Jabatan Pengguna";
    } else {
        previewJabatan.textContent = jabatanInputan;
    }
});




const inputBio = document.querySelector('#inputBio');
const previewBio = document.querySelector('#previewBio');

console.log(inputBio);
console.log(previewBio);

inputBio.addEventListener('input', function() {
    console.log(" Pengguna mengetik di kolom Bio!");
    const bioInputan = inputBio.value;

    if (bioInputan === "") {
        previewBio.textContent = "Bio singkat akan muncul di sini...";
    } else {
        previewBio.textContent = bioInputan;
    }
});




const inputWarna = document.querySelector('#inputWarna');
const cardPreview = document.querySelector('#previewCard');

if (inputWarna && cardPreview) {
    console.log(inputWarna);
    inputWarna.addEventListener('input', function() {
        const warnaDipilih = inputWarna.value;
        console.log(" Warna tema diubah ke:", warnaDipilih);
        cardPreview.style.backgroundColor = warnaDipilih;
    });
}


