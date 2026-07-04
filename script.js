const form = document.getElementById("formPengajuan");
const tableBody = document.getElementById("tableBody");
const btnSubmit = document.getElementById("btnSubmit");

let editRow = null;

// ==============================
// EVENT SUBMIT
// ==============================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Mengambil nilai input
    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const layanan = document.getElementById("layanan").value;
    const keterangan = document.getElementById("keterangan").value.trim();

    // Validasi
    if (nama === "" || nim === "" || layanan === "" || keterangan === "") {

        alert("Semua data harus diisi!");

        return;

    }

    // ==========================
    // EDIT DATA
    // ==========================

    if (editRow !== null) {

        editRow.cells[1].textContent = nama;
        editRow.cells[2].textContent = nim;
        editRow.cells[3].textContent = layanan;
        editRow.cells[4].textContent = keterangan;

        editRow = null;

        btnSubmit.textContent = "Tambah Data";

    }

    // ==========================
    // TAMBAH DATA
    // ==========================

    else {

        const row = document.createElement("tr");

        // Kolom Nomor
        const noCell = document.createElement("td");
        noCell.textContent = tableBody.rows.length + 1;

        // Kolom Nama
        const namaCell = document.createElement("td");
        namaCell.textContent = nama;

        // Kolom NIM
        const nimCell = document.createElement("td");
        nimCell.textContent = nim;

        // Kolom Layanan
        const layananCell = document.createElement("td");
        layananCell.textContent = layanan;

        // Kolom Keterangan
        const ketCell = document.createElement("td");
        ketCell.textContent = keterangan;

        // Kolom Aksi
        const aksiCell = document.createElement("td");

        // Tombol Edit
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn-edit";

        // Tombol Hapus
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.className = "btn-delete";

        // ==========================
        // EVENT EDIT
        // ==========================

        editButton.addEventListener("click", function () {

            document.getElementById("nama").value = namaCell.textContent;
            document.getElementById("nim").value = nimCell.textContent;
            document.getElementById("layanan").value = layananCell.textContent;
            document.getElementById("keterangan").value = ketCell.textContent;

            editRow = row;

            btnSubmit.textContent = "Update Data";

        });

        // ==========================
        // EVENT HAPUS
        // ==========================

        deleteButton.addEventListener("click", function () {

            const konfirmasi = confirm("Apakah data ingin dihapus?");

            if (konfirmasi) {

                tableBody.removeChild(row);

                updateNomor();

            }

        });

        // Menambahkan tombol ke kolom aksi
        aksiCell.appendChild(editButton);
        aksiCell.appendChild(deleteButton);

        // Menambahkan semua kolom ke baris
        row.appendChild(noCell);
        row.appendChild(namaCell);
        row.appendChild(nimCell);
        row.appendChild(layananCell);
        row.appendChild(ketCell);
        row.appendChild(aksiCell);

        // Menambahkan baris ke tabel
        tableBody.appendChild(row);

    }

    // Reset Form
    form.reset();

});

// ==============================
// UPDATE NOMOR OTOMATIS
// ==============================

function updateNomor() {

    const rows = tableBody.rows;

    for (let i = 0; i < rows.length; i++) {

        rows[i].cells[0].textContent = i + 1;

    }

}