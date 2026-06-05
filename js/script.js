//* Daftar Kode Layanan *//

const LAYANAN = ["CAK", "PDA", "TNM", "SKA"]

//* validasi *//

function validasiForm(){
    //* dapatkan semua nilai dari inputan *//
    //* trim menghilangkan input spasi *//

    const namalengkap = document.getElementById('namalengkap').value.trim();
    const nim = document.getElementById('Nim').value.trim();
    const prodi = document.getElementById('prodi').value.trim();
    const layanan = document.getElementById('layanan').value;
    const tanggal = document.getElementById('tanggal').value;
    const keterangan = document.getElementById('keterangan').value.trim();

    if (namalengkap === '' || nim === '' || prodi === '' || layanan === '' || tanggal === '' ){
        alert("X Semua field harus diisi !");
        return false;
        //* mencegah form tersubmit *//


    }


}
