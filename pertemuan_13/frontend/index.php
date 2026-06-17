<!DOCTYPE html>
<html>

<head>
    <title>CRUD API Mahasiswa</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <h1>Data Mahasiswa (API)</h1>

    <form id="form">
        <input type="hidden" id="edit_id" value="">
        <input type="text" id="nama" placeholder="Nama">
        <input type="text" id="nim" placeholder="NIM">
        <input type="text" id="jurusan" placeholder="Jurusan">
        <input type="email" id="email" placeholder="Email">
        <button type="submit" id="btnSimpan">Simpan</button>
        <button type="button" id="btnBatal" onclick="batalEdit()" style="display:none;">Batal</button>
    </form>

    <table border="1">
        <thead>
            <tr>
                <th>Nama</th>
                <th>NIM</th>
                <th>Jurusan</th>
                <th>Email</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody id="data"></tbody>
    </table>

    <script src="script.js"></script>
</body>

</html>
