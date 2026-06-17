<?php
include 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method == "POST") {
    $nama    = $_POST['nama'];
    $nim     = $_POST['nim'];
    $jurusan = $_POST['jurusan'];
    $email   = $_POST['email'];

    mysqli_query($conn, "INSERT INTO mahasiswa(nama,nim,jurusan,email)
              VALUES('$nama','$nim','$jurusan','$email')");

    echo json_encode(["status" => "sukses tambah"]);
}

if ($method == "PUT") {
    parse_str(file_get_contents("php://input"), $_PUT);

    $id      = $_PUT['id'];
    $nama    = $_PUT['nama'];
    $nim     = $_PUT['nim'];
    $jurusan = $_PUT['jurusan'];
    $email   = $_PUT['email'];

    mysqli_query($conn, "UPDATE mahasiswa SET nama='$nama', nim='$nim', jurusan='$jurusan', email='$email' WHERE id=$id");

    echo json_encode(["status" => "sukses update"]);
}

if ($method == "DELETE") {
    parse_str(file_get_contents("php://input"), $_DELETE);

    $id = $_DELETE['id'];

    mysqli_query($conn, "DELETE FROM mahasiswa WHERE id=$id");

    echo json_encode(["status" => "sukses hapus"]);
}
