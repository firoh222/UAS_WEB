import react, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// --- DATA BERITA VALID & LENGKAP ---
const DATA_BERITA = [
  {
    id: 1,
    judul:
      "Skandal Perselingkuhan Viral: Istri Sah Bongkar Bukti Digital di Media Sosial",
    kategori: "Viral",
    tanggal: "29 Desember 2025",
    isi: "Dunia maya kembali dihebohkan dengan unggahan seorang istri sah berisinial AR yang membeberkan bukti percakapan digital suami dengan pihak ketiga. Dalam unggahan yang telah lebih dari 100.000 kali tersebut, AR menyertakan bukti mutasi rekening dan reservasi hotel sebagai penguat laporan. pakar hukum keluarga menyatakan bahwa bukti digital kini memiliki kedudukan yang kuat dalam persidangan jika didapatkan tanpa melanggar UU ITE. Saat ini, kedua belah pihak sedang dalam proses mediasi di bawah pendamping konsultan pernikahan.",
    gambar:
      "https://timesindonesia.co.id/_next/image?url=https%3A%2F%2Fcdn-1.timesmedia.co.id%2Fimages%2F2023%2F06%2F23%2Fselingkuh.jpg&w=1200&q=70",
  },
  {
    id: 2,
    judul:
      "Program Makan Bergizi Gratis (MBG) Mulai Didistribusikan ke 5.000 sekolah",
    kategori: "MBG",
    tanggal: "02 januari 2026",
    isi: "Pemerintah resmi meluncurkan fase pertama program makan bergizi Gratis (MBG) yang menargetkan peningkatan gizi anak sekolah di wilayah 3T (Terdapat, Terluar, Tertinggi). Berdasarkan data kemenkes,menu yang disajikan telah memenuhi standar kalori harian dengan komposisi protein hewani, sayur-sayuran, dan buah-buahan lokal. program ini tidak hanya berfokus pada kesehatan siswa, tetapi juga memberdayakan eknomi lokal melalui penyerapan hasil tani dari masyarakat sekitar sekolah. Evaluasi berkala akan dilakukan setiap bulan untuk memantau indeks massa tubuh (IMT) para siswa penerima manfaat.",
    gambar:
      "https://static.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/p1/04/2025/09/28/77ed21ef-52ce-44ea-9666-de05001208d7-570552099.jpeg",
  },
  {
    id: 3,
    judul:
      "BPOM Cabut Izin Edar 5 Brand Kosmetik Viral Akibat Hidrokuinon Tinggi",
    kategori: "Kecantikan",
    tanggal: "30 juli 2025",
    isi: "Badan Pengawas Obat dan Makanan (BPOM) Secara resmi mencabut izin edar lima produk kecantikan yang  viral di TikTok karena terbukti mengandung senyawa Hidrokuinon di atas ambang batas aman. Pengguna bahan tersebut dalam jangka panjang tanpa resep dokter dapat menyebabkan okronosis atau perubahan warna kulit menjadi kehitaman yang bersifat permanen. BPOM mengimbau masyarakat untuk selalu mengecek nomor registrasi produk melalui aplikasi BPOM Mobile sebelum melakukan pembeliann. Saat ini, ribuan paket produk tersebut telah ditarik dari gudang distributor di seluruh indonesia guna mencegah resiko kesehatan masyarakat lebih lanjut.",
    gambar:
      "https://akcdn.detik.net.id/community/media/visual/2020/10/27/ilustrasi-kosmetik_169.jpeg?w=700&q=90",
  },
];

function App() {
  const [beritaPilihan, setBeritaPilihan] = useState(null);
  const [menuAktif, setMenuAktif] = useState("beranda");

  const renderKontenMenu = () => {
    if (menuAktif === "beranda") {
      return (
        <div className="row">
          {DATA_BERITA.map((berita) => (
            <div className="col-md-4 mb-4" key={berita.id}>
              <div
                className="card h-100 border-0 shadow-sm"
                style={{ borderRadius: "20px" }}
              >
                <img
                  src={berita.gambar}
                  className="card-img-top"
                  alt={berita.judul}
                  style={{
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "20px 20px 0 0",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between mb-2">
                    <span
                      className="badge"
                      style={{ backgroundColor: "#ffc1e3", color: "#d63384" }}
                    >
                      {berita.kategori}
                    </span>
                    <small className="text-muted small">{berita.tanggal}</small>
                  </div>
                  <h6 className="card-text text-bold" style={{ color: "#333" }}>
                    {berita.judul}
                  </h6>
                  <p className="card-text text-secondary small flex-grow-1">
                    {berita.isi.substring(0, 110)}...
                  </p>
                  <button
                    className="btn btn-sm text-while mt-3"
                    style={{
                      backgroundColor: "#d63384",
                      borderRadius: "10px",
                      border: "none",
                    }}
                    onClick={() => setBeritaPilihan(berita)}
                  >
                    Baca selengkapnya
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="text-center py-5 bg-white rounded-4 show-sm">
        <i className="bi bi-info-circle fs-1" style={{ color: "#d63384" }}></i>
        <h4 className="mt-3 fw-bold">Menu {menuAktif.toUpperCase()}</h4>
        <p className="text-secondary px-4">
          Menu ini menampilkan data terkini terkait {menuAktif} dalam waktu
          dekat.
        </p>
        <button
          className="btn btn-danger btn-sm px-4"
          style={{ backgroundColor: "#d63384", border: "none" }}
          onClick={() => setMenuAktif("beranda")}
        >
          kembali
        </button>
      </div>
    );
  };

  return (
    <div
      className="d-flex flex-column min-vh-100"
      style={{ backgroundColor: "#fff5f8" }}
    >
      {/* 1. NAVBAR ATAS (Header) */}
      <nav
        className="navbar navbar-expand-lg sticky-top shadow-sm py-3"
        style={{
          background: "linear-gradient(135deg, #d63384 0%, #ff85a2 100%)",
        }}
      >
        <div className="container">
          <a
            className="navbar-brand fw-bold text-white d-flex align-items-center"
            href="#"
            onClick={() => {
              setBeritaPilihan(null);
              setMenuAktif("beranda");
            }}
          >
            <i className="bi bi-newspaper me-2"></i> INDONEWS
          </a>

          {/* TULISAN YANG BISA DIKLIK */}
          <div
            className="text-white small d-none d-md-block"
            style={{ cursor: "pointer", opacity: "0.9" }}
            onClick={() =>
              alert(
                "Terima kasih telah mempercayai IndoNew sebagai sumber berita harian Anda!"
              )
            }
          >
            <i className="bi bi-patch-check-fill me-1"></i> Update Tercepat &
            Terpercaya
          </div>
        </div>
      </nav>

      {/* 2. KONTEN UTAMA */}
      <main
        className="container my-5 flex-grow-1"
        style={{ paddingBottom: "80px" }}
      >
        {!beritaPilihan ? (
          <div>
            <div className="mb-4">
              <h3 className="fw-bold mb-1" style={{ color: "#d63384" }}>
                Portal Berita 2025
              </h3>
              <p className="text-muted">
                Menyajikan informasi valid seputar Viral, MBG, dan Lifestyle.
              </p>
              <hr
                style={{
                  width: "50px",
                  height: "4px",
                  backgroundColor: "#d63384",
                  opacity: "1",
                }}
              />
            </div>
            {renderKontenMenu()}
          </div>
        ) : (
          <div className="row justify-content-center">
            <div className="col-lg-9 bg-white p-4 p-md-5 rounded-4 shadow-sm border-0">
              <button
                className="btn btn-outline-danger btn-sm mb-4 rounded-pill"
                onClick={() => setBeritaPilihan(null)}
              >
                <i className="bi bi-arrow-left"></i> Kembali
              </button>
              <img
                src={beritaPilihan.gambar}
                className="img-fluid rounded-4 mb-4 w-100 shadow-sm"
                alt="img"
                style={{ maxHeight: "450px", objectFit: "cover" }}
              />
              <div className="mb-3 d-flex align-items-center">
                <span
                  className="badge me-3 p-2 px-3"
                  style={{ backgroundColor: "#ffc1e3", color: "#d63384" }}
                >
                  {beritaPilihan.kategori}
                </span>
                <span className="text-muted small">
                  <i className="bi bi-calendar-event me-1"></i>{" "}
                  {beritaPilihan.tanggal}
                </span>
              </div>
              <h1
                className="fw-bold mb-4"
                style={{ color: "#333", fontSize: "2.2rem" }}
              >
                {beritaPilihan.judul}
              </h1>
              <p
                className="text-dark"
                style={{
                  lineHeight: "2",
                  textAlign: "justify",
                  fontSize: "1.1rem",
                }}
              >
                {beritaPilihan.isi}
              </p>
              <div
                className="p-4 mt-5 rounded-4 border-start border-4 border-danger"
                style={{ backgroundColor: "#fff0f3" }}
              >
                <h6 className="fw-bold mb-2">
                  <i className="bi bi-info-square-fill me-2 text-danger"></i>
                  Catatan Redaksi:
                </h6>
                <p className="small text-muted mb-0">
                  Informasi di atas telah diverifikasi melalui sumber resmi
                  Kemenkes, BPOM, dan pengamatan media sosial terkini. Redaksi
                  berkomitmen menjaga akurasi data untuk pembaca.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 3. BOTTOM NAVBAR */}
      <nav className="navbar fixed-bottom bg-white border-top shadow-lg py-2 rounded-top-4">
        <div className="container d-flex justify-content-around">
          <button
            className={`btn border-0 d-flex flex-column align-items-center ${
              menuAktif === "beranda" ? "text-danger" : "text-muted"
            }`}
            onClick={() => {
              setMenuAktif("beranda");
              setBeritaPilihan(null);
            }}
          >
            <i
              className={`bi bi-house-heart${
                menuAktif === "beranda" ? "-fill" : ""
              } fs-4`}
            ></i>
            <span style={{ fontSize: "11px", fontWeight: "600" }}>Beranda</span>
          </button>

          <button
            className={`btn border-0 d-flex flex-column align-items-center ${
              menuAktif === "cari" ? "text-danger" : "text-muted"
            }`}
            onClick={() => {
              setMenuAktif("cari");
              setBeritaPilihan(null);
            }}
          >
            <i className="bi bi-search-heart fs-4"></i>
            <span style={{ fontSize: "11px", fontWeight: "600" }}>Cari</span>
          </button>

          <button
            className={`btn border-0 d-flex flex-column align-items-center ${
              menuAktif === "profil" ? "text-danger" : "text-muted"
            }`}
            onClick={() => {
              setMenuAktif("profil");
              setBeritaPilihan(null);
            }}
          >
            <i
              className={`bi bi-person-badge${
                menuAktif === "profil" ? "-fill" : ""
              } fs-4`}
            ></i>
            <span style={{ fontSize: "11px", fontWeight: "600" }}>Profil</span>
          </button>
        </div>
      </nav>

      {/* 4. FOOTER */}
      <footer
        className="bg-dark text-white py-4"
        style={{ marginBottom: "70px" }}
      >
        <div className="container text-center">
          <h5 className="fw-bold small">INDONEWS PORTAL &copy; 2025</h5>
          <p className="text-secondary" style={{ fontSize: "10px" }}>
            Dibuat untuk Tugas UAS Pemrograman Web
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
