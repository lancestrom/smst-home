import './App.css'

function App() {
  return (
    <>

    <section className="hero">
        <div className="container">
            <div className="brand-row">
                <div className="brand-mark">
                    <i className="bi bi-mortarboard-fill"></i>
                </div>
                <div>
                    <div className="brand-name">SMST</div>
                    <span className="brand-caption">Integrated School Platform</span>
                </div>
            </div>

            <div className="row align-items-center g-5">

                <div className="col-lg-6">
                    <span className="hero-label">
                        <i className="bi bi-stars me-2"></i>
                        EKOSISTEM DIGITAL PENDIDIKAN
                    </span>

                    <h1 className="mt-4 mb-4">
                        Satu Sistem,<br />
                        <span className="text-primary-custom">Satu Data,</span><br />
                        Sekolah Terintegrasi.
                    </h1>

                    <p className="hero-desc">
                        Sistem Manajemen Sekolah Terintegrasi (SMST) merupakan
                        platform digital yang dirancang untuk mengelola seluruh
                        aktivitas dan administrasi sekolah dalam satu ekosistem
                        informasi yang terpusat, terstruktur, dan saling terhubung.
                    </p>

                    <div className="d-flex gap-4 mt-4 flex-wrap">
                        <div>
                            <h4 className="fw-bold mb-1">01</h4>
                            <small className="text-secondary">Data Terpusat</small>
                        </div>
                        <div>
                            <h4 className="fw-bold mb-1">02</h4>
                            <small className="text-secondary">Sistem Terintegrasi</small>
                        </div>
                        <div>
                            <h4 className="fw-bold mb-1">03</h4>
                            <small className="text-secondary">Digitalisasi Sekolah</small>
                        </div>
                    </div>
                </div>

                
                <div className="col-lg-6">
                    <div className="dashboard">

                        <div className="dashboard-header d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="fw-bold mb-1">Ringkasan Sistem</h6>
                                <small className="text-secondary">Ekosistem informasi sekolah</small>
                            </div>
                            <span className="dashboard-status">TERINTEGRASI</span>
                        </div>

                        <div className="row g-3">

                            <div className="col-6">
                                <div className="dashboard-card">
                                    <div className="dashboard-icon bg-primary-subtle text-primary">
                                        <i className="bi bi-people-fill"></i>
                                    </div>
                                    <small className="text-secondary">Manajemen</small>
                                    <h6 className="fw-bold mb-0">Peserta Didik</h6>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="dashboard-card">
                                    <div className="dashboard-icon bg-success-subtle text-success">
                                        <i className="bi bi-person-workspace"></i>
                                    </div>
                                    <small className="text-secondary">Manajemen</small>
                                    <h6 className="fw-bold mb-0">Guru & Tendik</h6>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="dashboard-card">
                                    <div className="dashboard-icon bg-warning-subtle text-warning">
                                        <i className="bi bi-book-half"></i>
                                    </div>
                                    <small className="text-secondary">Manajemen</small>
                                    <h6 className="fw-bold mb-0">Akademik</h6>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="dashboard-card">
                                    <div className="dashboard-icon bg-info-subtle text-info">
                                        <i className="bi bi-database-fill"></i>
                                    </div>
                                    <small className="text-secondary">Manajemen</small>
                                    <h6 className="fw-bold mb-0">Data Sekolah</h6>
                                </div>
                            </div>

                        </div>

                        <div className="mt-4 p-3 rounded-3 bg-light">
                            <div className="d-flex align-items-center gap-2">
                                <i className="bi bi-diagram-3-fill text-primary fs-4"></i>
                                <div>
                                    <h6 className="fw-bold mb-0">Data saling terhubung</h6>
                                    <small className="text-secondary">Satu sumber informasi yang konsisten</small>
                                </div>
                            </div>
                            <div className="progress mt-3" style={{ height: '6px' }}>
                                <div className="progress-bar bg-primary" style={{ width: '100%' }}></div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    </section>


    
    <section className="section">
        <div className="container">
            <div className="row align-items-center g-5">

                <div className="col-lg-5">
                    <span className="section-label">MENGENAL SMST</span>
                    <h2 className="section-title mt-3">
                        Apa Itu Sistem Manajemen Sekolah Terintegrasi?
                    </h2>
                </div>

                <div className="col-lg-7">
                    <p className="section-desc">
                        SMST adalah sebuah sistem informasi berbasis digital yang
                        mengintegrasikan berbagai proses pengelolaan sekolah ke
                        dalam satu platform. Sistem ini menghubungkan data peserta
                        didik, tenaga pendidik, akademik, kurikulum, administrasi,
                        keuangan, hingga informasi kelembagaan.
                    </p>

                    <p className="section-desc mb-0">
                        Dengan integrasi tersebut, setiap bagian sekolah dapat
                        mengelola informasi sesuai dengan tugas dan kewenangannya.
                        Data yang tersimpan secara terpusat membantu mengurangi
                        duplikasi, meningkatkan akurasi informasi, serta mendukung
                        pengambilan keputusan berdasarkan data yang tersedia.
                    </p>
                </div>

            </div>
        </div>
    </section>


    
    <section className="section bg-soft">
        <div className="container">

            <div className="text-center mb-5">
                <span className="section-label">EKOSISTEM DIGITAL</span>
                <h2 className="section-title mt-3">Satu Platform, Berbagai Modul</h2>
                <p className="section-desc mx-auto" style={{ maxWidth: '650px' }}>
                    Seluruh kebutuhan pengelolaan sekolah terhubung melalui
                    modul-modul yang saling mendukung dalam satu sistem.
                </p>
            </div>

            <div className="row g-4">

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-primary-subtle text-primary">
                            <i className="bi bi-people-fill"></i>
                        </div>
                        <h5>Manajemen Peserta Didik</h5>
                        <p>Pengelolaan identitas, data siswa, rombongan belajar, riwayat pendidikan, dan administrasi
                            peserta didik.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-success-subtle text-success">
                            <i className="bi bi-person-badge-fill"></i>
                        </div>
                        <h5>Manajemen Guru & Tendik</h5>
                        <p>Pengelolaan data pendidik, tenaga kependidikan, pembagian tugas, serta administrasi
                            kepegawaian.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-warning-subtle text-warning">
                            <i className="bi bi-journal-bookmark-fill"></i>
                        </div>
                        <h5>Manajemen Akademik</h5>
                        <p>Pengelolaan jadwal pelajaran, kalender akademik, penilaian, presensi, dan hasil belajar
                            siswa.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-info-subtle text-info">
                            <i className="bi bi-building-fill"></i>
                        </div>
                        <h5>Manajemen Kelembagaan</h5>
                        <p>Pengelolaan profil sekolah, program keahlian, visi misi, fasilitas, dan informasi
                            kelembagaan.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-danger-subtle text-danger">
                            <i className="bi bi-wallet2"></i>
                        </div>
                        <h5>Manajemen Keuangan</h5>
                        <p>Pengelolaan administrasi keuangan, pencatatan transaksi, anggaran, dan laporan keuangan
                            sekolah.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-secondary-subtle text-secondary">
                            <i className="bi bi-briefcase-fill"></i>
                        </div>
                        <h5>Manajemen Kemitraan</h5>
                        <p>Pengelolaan hubungan industri, praktik kerja lapangan, kerja sama, dan penelusuran lulusan.
                        </p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-primary-subtle text-primary">
                            <i className="bi bi-globe2"></i>
                        </div>
                        <h5>Website Sekolah</h5>
                        <p>Pengelolaan informasi publik, berita, pengumuman, program keahlian, dan profil sekolah.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-success-subtle text-success">
                            <i className="bi bi-pc-display-horizontal"></i>
                        </div>
                        <h5>Sistem Ujian Digital</h5>
                        <p>Pengelolaan bank soal, ujian berbasis komputer, jadwal ujian, dan hasil evaluasi
                            pembelajaran.</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="module-card">
                        <div className="module-icon bg-warning-subtle text-warning">
                            <i className="bi bi-bar-chart-line-fill"></i>
                        </div>
                        <h5>Laporan & Analisis Data</h5>
                        <p>Penyajian informasi dan laporan terintegrasi sebagai dasar monitoring serta evaluasi sekolah.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>


    
    <section className="section">
        <div className="container">

            <div className="text-center mb-5">
                <span className="section-label">INTEGRASI SISTEM</span>
                <h2 className="section-title mt-3">Bagaimana SMST Bekerja?</h2>
                <p className="section-desc mx-auto" style={{ maxWidth: '650px' }}>
                    Setiap modul bekerja dalam satu ekosistem data yang saling
                    terhubung sehingga informasi dapat dikelola secara konsisten.
                </p>
            </div>

            <div className="row g-3 align-items-center">

                <div className="col-6 col-md-3">
                    <div className="integration-box">
                        <i className="bi bi-person-lines-fill"></i>
                        <h6>Data Master</h6>
                        <small>Data dasar sekolah</small>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="integration-box">
                        <i className="bi bi-diagram-3"></i>
                        <h6>Modul Sistem</h6>
                        <small>Pengelolaan terintegrasi</small>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="integration-box">
                        <i className="bi bi-database-check"></i>
                        <h6>Database Terpusat</h6>
                        <small>Penyimpanan informasi</small>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="integration-box">
                        <i className="bi bi-graph-up-arrow"></i>
                        <h6>Laporan Informasi</h6>
                        <small>Monitoring dan evaluasi</small>
                    </div>
                </div>

            </div>
        </div>
    </section>


    
    <section className="section bg-soft">
        <div className="container">

            <div className="row align-items-center g-5">

                <div className="col-lg-6">
                    <span className="section-label">MANFAAT & KEUNGGULAN</span>
                    <h2 className="section-title mt-3 mb-4">
                        Membangun Pengelolaan Sekolah yang Lebih Efektif
                    </h2>

                    <p className="section-desc">
                        Digitalisasi bukan hanya tentang penggunaan teknologi,
                        tetapi juga tentang membangun tata kelola sekolah yang
                        lebih terorganisasi, transparan, dan berorientasi pada
                        peningkatan kualitas pendidikan.
                    </p>
                </div>

                <div className="col-lg-6">

                    <div className="feature-item">
                        <div className="feature-icon">
                            <i className="bi bi-database-fill-check"></i>
                        </div>
                        <div>
                            <h6>Data Terpusat dan Terintegrasi</h6>
                            <p>Informasi sekolah dikelola dalam satu sumber data untuk meminimalkan duplikasi.</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <i className="bi bi-clock-history"></i>
                        </div>
                        <div>
                            <h6>Efisiensi Administrasi</h6>
                            <p>Proses pengelolaan data dan administrasi menjadi lebih terstruktur dan efisien.</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <i className="bi bi-shield-lock-fill"></i>
                        </div>
                        <div>
                            <h6>Keamanan dan Hak Akses</h6>
                            <p>Pengelolaan informasi berdasarkan peran dan kewenangan setiap pengguna.</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <i className="bi bi-file-earmark-bar-graph-fill"></i>
                        </div>
                        <div>
                            <h6>Laporan Lebih Terstruktur</h6>
                            <p>Informasi dan laporan membantu proses monitoring, evaluasi, dan pengambilan keputusan.
                            </p>
                        </div>
                    </div>

                    <div className="feature-item mb-0">
                        <div className="feature-icon">
                            <i className="bi bi-arrow-repeat"></i>
                        </div>
                        <div>
                            <h6>Integrasi Antarbagian</h6>
                            <p>Setiap unit kerja dapat terhubung melalui informasi yang konsisten dan saling mendukung.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>


    
    <section className="section">
        <div className="container">
            <div className="closing">
                <i className="bi bi-mortarboard-fill fs-1 mb-3 d-block"></i>

                <h2>Mewujudkan Sekolah Digital yang Terintegrasi</h2>

                <p>
                    Sistem Manajemen Sekolah Terintegrasi menjadi fondasi
                    transformasi digital dalam pengelolaan pendidikan.
                    Menghubungkan manusia, proses, dan informasi dalam satu
                    ekosistem untuk mendukung pelayanan pendidikan yang lebih
                    efektif, transparan, dan berkualitas.
                </p>
            </div>
        </div>
    </section>


    
    <footer>
        <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div>
                    <strong className="text-dark">SMST</strong>
                    <span className="ms-2">Sistem Manajemen Sekolah Terintegrasi</span>
                </div>

                <div>
                    © 2026 Sistem Manajemen Sekolah Terintegrasi.
                </div>
            </div>
        </div>
    </footer>
    </>
  )
}

export default App
