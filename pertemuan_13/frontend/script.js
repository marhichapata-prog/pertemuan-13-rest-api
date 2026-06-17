const apiURL = "http://localhost/pertemuan_13/api/mahasiswa.php";
const actionURL = "http://localhost/pertemuan_13/api/mahasiswa_action.php";

const form = document.getElementById("form");
const dataTabel = document.getElementById("data");

// LOAD DATA
function loadData() {
    fetch(apiURL)
        .then(res => res.json())
        .then(data => {

            console.log(data);

            dataTabel.innerHTML = "";

            data.forEach(mhs => {
                dataTabel.innerHTML += `
                <tr>
                    <td>${mhs.nama}</td>
                    <td>${mhs.nim}</td>
                    <td>${mhs.jurusan}</td>
                    <td>${mhs.email}</td>
                    <td>
                        <button onclick="edit(${mhs.id}, '${mhs.nama}', '${mhs.nim}', '${mhs.jurusan}', '${mhs.email}')">Edit</button>
                        <button onclick="hapus(${mhs.id})">Hapus</button>
                    </td>
                </tr>
                `;
            });
        })
        .catch(err => console.log(err));
}

// TAMBAH / UPDATE DATA
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("edit_id").value;

    if (id) {
        // MODE EDIT - gunakan PUT
        const params = `id=${id}&nama=${document.getElementById("nama").value}&nim=${document.getElementById("nim").value}&jurusan=${document.getElementById("jurusan").value}&email=${document.getElementById("email").value}`;

        fetch(actionURL, {
            method: "PUT",
            body: params,
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        })
            .then(res => res.json())
            .then(res => {
                alert(res.status);
                batalEdit();
                loadData();
            });
    } else {
        // MODE TAMBAH - gunakan POST
        const formData = new FormData();
        formData.append("nama", document.getElementById("nama").value);
        formData.append("nim", document.getElementById("nim").value);
        formData.append("jurusan", document.getElementById("jurusan").value);
        formData.append("email", document.getElementById("email").value);

        fetch(actionURL, {
            method: "POST",
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                alert(res.status);
                loadData();
                form.reset();
            });
    }
});

// FUNGSI EDIT - isi form dengan data yang dipilih
function edit(id, nama, nim, jurusan, email) {
    document.getElementById("edit_id").value = id;
    document.getElementById("nama").value = nama;
    document.getElementById("nim").value = nim;
    document.getElementById("jurusan").value = jurusan;
    document.getElementById("email").value = email;

    document.getElementById("btnSimpan").textContent = "Update";
    document.getElementById("btnBatal").style.display = "inline";
}

// BATAL EDIT - kembalikan form ke mode tambah
function batalEdit() {
    document.getElementById("edit_id").value = "";
    form.reset();
    document.getElementById("btnSimpan").textContent = "Simpan";
    document.getElementById("btnBatal").style.display = "none";
}

// HAPUS DATA
function hapus(id) {
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    fetch(actionURL, {
        method: "DELETE",
        body: `id=${id}`,
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
    })
        .then(res => res.json())
        .then(res => {
            alert(res.status);
            loadData();
        });
}

// LOAD AWAL
loadData();
