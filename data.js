// Konfigurasi awal Kelompok 3 sesuai Makalah PW1 (dapat diubah juga melalui halaman Profile Kelompok)
const DEFAULT_KELOMPOK = {
  namaKelompok: "Kelompok 3 (Tiga)",
  kelas: "05TPLP019",
  prodi: "Teknik Informatika, Universitas Pamulang",
  mataKuliah: "Pemrograman Web 1",
  dosenPengampu: "Maulana Ardhiansyah, S.Kom, M.Kom (NIDN. 0414028003)",
  judulMakalah: "Modul Praktis Pemrograman Web 1 dengan HTML5, Tailwind CSS, dan JavaScript ES6+",
  anggota: [
    {
      nama: "Mochamad Dava Dinata",
      nim: "241011400771",
      peran: "Ketua Kelompok",
      email: "dava78044@gmail.com",
      foto: "dava.jpg",
      bio: "Aktif dalam kegiatan akademik dan pengembangan proyek di bidang teknologi informasi, khususnya pengembangan sistem berbasis web."
    },
    {
      nama: "Nasya Aprillia",
      nim: "241011400768",
      peran: "Anggota",
      email: "nasyanacaa204@gmail.com",
      foto: "nasya.jpg",
      bio: "Pribadi yang terus belajar dan berkembang."
    },
    {
      nama: "Ahmad Rizky Saputra",
      nim: "241011402362",
      peran: "Anggota",
      email: "ahmadrizkyxtkj2@gmail.com",
      foto: "rizky.jpg",
      bio: "Mahasiswa semester 5 Teknik Informatika."
    }
  ]
};

const MAKALAH_FILE = {
  namaFile: "Makalah klp3 PW1 Fiks revisi.10.1.docx",
  urlEncoded: "Makalah%20klp3%20PW1%20Fiks%20revisi.10.1.docx",
  ukuranLabel: "5,18 MB",
  keterangan: "Dokumen Microsoft Word (.docx) lengkap berisi Halaman Pengesahan, Kata Pengantar, BAB I hingga BAB VIII, 69 gambar kode/tampilan, Daftar Pustaka, dan Biografi Penulis."
};

const DATA_BAB = [
  {
    kode: "01",
    bab: "BAB I PENDAHULUAN WEB DEVELOPMENT",
    ringkasan: "Perkembangan web modern, peran HTML5, Tailwind CSS, dan JavaScript ES6+, alat pengembangan, serta workflow kerja.",
    sub: [
      {
        id: "b1-1",
        nomor: "1.1",
        judul: "1.1 Perkembangan Teknologi Web di Era Modern",
        ringkasan: "Evolusi World Wide Web sejak 1991 hingga era HTML5, ES6+, SPA/SSR, headless API, PWA, dan Tailwind CSS v4.",
        penjelasan: [
          "World Wide Web diperkenalkan oleh Tim Berners-Lee pada awal 1990-an di CERN sebagai sarana berbagi dokumen teks statis. Seiring bertambahnya perangkat dan kebutuhan interaksi, era web modern ditandai oleh tiga perubahan utama: HTML5 dengan elemen semantik dan multimedia native, JavaScript sejak standar ES2015 (ES6+), serta pendekatan utility-first styling seperti Tailwind CSS.",
          "Evolusi arsitektur turut melahirkan Single Page Application (SPA), Server-Side Rendering (SSR) dan Static Site Generation (SSG) untuk kecepatan dan SEO, komunikasi data headless lewat REST API atau GraphQL, hingga Progressive Web Apps (PWA) yang bisa berjalan luring."
        ],
        poinPenting: [
          "1991: Website pertama dipublikasikan oleh Tim Berners-Lee di CERN; 1995: JavaScript oleh Brendan Eich; 1996: CSS Level 1.",
          "2014: HTML5 resmi W3C; 2015: ECMAScript 2015 (ES6); 2017: Tailwind CSS rilis; 2025: Tailwind CSS v4 dengan konfigurasi berbasis CSS.",
          "Kombinasi HTML5, Tailwind CSS, dan JavaScript ES6+ dipilih karena menjadi fondasi hampir seluruh framework web modern."
        ],
        script: "<table>\n  <thead><tr><th>Tahun</th><th>Peristiwa</th></tr></thead>\n  <tbody>\n    <tr><td>1991</td><td>Website pertama di CERN</td></tr>\n    <tr><td>2014</td><td>HTML5 menjadi rekomendasi W3C</td></tr>\n    <tr><td>2015</td><td>ECMAScript 2015 (ES6) dirilis</td></tr>\n    <tr><td>2025</td><td>Tailwind CSS v4 berbasis CSS</td></tr>\n  </tbody>\n</table>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}table{width:100%;border-collapse:collapse}th,td{border:1px solid #7c7265;padding:8px;text-align:left}th{background:#ede8de}</style><table><thead><tr><th>Tahun</th><th>Tonggak Sejarah Web</th></tr></thead><tbody><tr><td>1991</td><td>Website pertama oleh Tim Berners-Lee di CERN</td></tr><tr><td>1995</td><td>JavaScript dikembangkan oleh Brendan Eich</td></tr><tr><td>2014</td><td>HTML5 resmi menjadi rekomendasi W3C</td></tr><tr><td>2015</td><td>ECMAScript 2015 (ES6) dirilis</td></tr><tr><td>2025</td><td>Tailwind CSS v4 dirilis</td></tr></tbody></table>",
        hasil: "Tabel tonggak perkembangan teknologi web dari 1991 sampai 2025."
      },
      {
        id: "b1-2",
        nomor: "1.2",
        judul: "1.2 Posisi HTML5, Tailwind CSS, dan JavaScript ES6+ dalam Ekosistem Web",
        ringkasan: "Pembagian tiga lapisan web: struktur (HTML5), presentasi (Tailwind CSS), dan perilaku (JavaScript ES6+).",
        penjelasan: [
          "Halaman web terdiri atas tiga lapisan saling melengkapi: HTML5 membangun kerangka dan makna konten, Tailwind CSS mengatur presentasi visual dan responsivitas melalui utility class seperti flex, p-4, dan text-center, sedangkan JavaScript ES6+ menangani interaksi, manipulasi DOM, dan pengambilan data.",
          "Pendekatan utility-first mencegah penumpukan CSS (CSS bloat) dan meminimalkan context switching. Meski begitu, pengembang tetap wajib menguasai konsep dasar CSS seperti Box Model, Flexbox, dan Grid agar mampu menyusun kelas utilitas secara tepat."
        ],
        poinPenting: [
          "HTML5 (Lapisan Struktur): membangun kerangka dan makna semantik konten.",
          "Tailwind CSS (Lapisan Presentasi): mengatur tampilan dan responsivitas dengan utility class.",
          "JavaScript ES6+ (Lapisan Perilaku): mengatur event, manipulasi DOM, validasi, dan konsumsi data API."
        ],
        script: "<article class=\"card\">\n  <h2>3 Lapisan Web Modern</h2>\n  <p>HTML5 untuk struktur, Tailwind CSS untuk gaya, dan JS ES6+ untuk perilaku.</p>\n</article>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#f7f4ee;color:#0f1a24}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}.box{background:#fffdf9;border:1.5px solid #7c7265;border-top:3px solid #b45309;padding:12px;border-radius:8px}</style><div class=\"grid\"><div class=\"box\"><strong>HTML5</strong><br>Lapisan Struktur</div><div class=\"box\"><strong>Tailwind CSS</strong><br>Lapisan Presentasi</div><div class=\"box\"><strong>JavaScript ES6+</strong><br>Lapisan Perilaku</div></div>",
        hasil: "Tiga kartu lapisan teknologi web tersusun sejajar dan responsif."
      },
      {
        id: "b1-3",
        nomor: "1.3",
        judul: "1.3 Alat Pengembangan: Code Editor, Browser, Git, dan Node.js",
        ringkasan: "Perangkat wajib pengembangan web: VS Code dan ekstensinya, Browser DevTools (F12), Git, serta Node.js/npm.",
        penjelasan: [
          "Visual Studio Code menjadi editor kode yang paling luas digunakan berkat dukungan ekstensi seperti Live Server (auto reload browser), Prettier (perapi format kode), dan Tailwind CSS IntelliSense (saran kelas otomatis).",
          "Browser modern seperti Chrome dan Firefox menyediakan Developer Tools (F12) dengan panel Elements, Console, Network, dan mode responsif. Git digunakan untuk kontrol versi kolaborasi kelompok, sedangkan Node.js dibutuhkan menjalankan npm saat memasang Tailwind CSS melalui CLI."
        ],
        poinPenting: [
          "Ekstensi VS Code rekomendasi: Live Server, Prettier, dan Tailwind CSS IntelliSense.",
          "DevTools (F12): Elements untuk inspeksi HTML/CSS, Console untuk debug JS, Network untuk memantau request.",
          "Verifikasi instalasi alat melalui terminal: node -v, npm -v, dan git --version."
        ],
        script: "# Memeriksa instalasi alat pengembangan di terminal\nnode -v\nnpm -v\ngit --version",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}ul{padding-left:18px;line-height:1.7}code{background:#ede8de;padding:2px 6px;border-radius:4px}</style><h3 style=\"margin-top:0\">Checklist Alat Pengembangan</h3><ul><li><strong>VS Code</strong>: Live Server, Prettier, Tailwind IntelliSense</li><li><strong>DevTools (F12)</strong>: Elements, Console, Network</li><li><strong>CLI</strong>: cek <code>node -v</code>, <code>npm -v</code>, dan <code>git --version</code></li></ul>",
        hasil: "Daftar ringkas alat pengembangan utama dan perintah pengecekan CLI."
      },
      {
        id: "b1-4",
        nomor: "1.4",
        judul: "1.4 Workflow Modern dalam Web Development",
        ringkasan: "Tahapan kerja terstruktur mulai perencanaan, struktur HTML5, styling mobile-first, interaksi JS, pengujian, hingga publikasi.",
        penjelasan: [
          "Alur kerja yang baik selalu diawali perencanaan sebelum mengetik kode: tentukan tujuan halaman, target pengguna, dan daftar halaman yang dibutuhkan. Setelah itu bangun kerangka HTML5 semantik terlebih dahulu, baru tambahkan styling Tailwind CSS dengan pendekatan mobile-first dan logika JavaScript ES6+.",
          "Setiap perubahan kecil diuji segera di browser dan berbagai ukuran layar lewat DevTools agar galat cepat ditemukan, lalu dicatat dengan Git sebelum dipublikasikan ke GitHub Pages atau dijalankan di server lokal."
        ],
        poinPenting: [
          "Urutan 6 tahap: Perencanaan, Struktur HTML5, Styling Mobile-First, Interaksi JS ES6+, Pengujian DevTools, Versi Git dan Publikasi.",
          "Pengujian dilakukan secara iteratif pada tiap perubahan kecil, bukan menunggu seluruh proyek selesai.",
          "Simpan berkas proyek secara konsisten dalam folder khusus sesuai nama proyek."
        ],
        script: "<ol>\n  <li>Perencanaan tujuan dan halaman</li>\n  <li>Struktur HTML5 semantik</li>\n  <li>Styling Tailwind CSS mobile-first</li>\n  <li>Interaksi JavaScript ES6+</li>\n  <li>Pengujian browser dan DevTools</li>\n  <li>Versi Git dan publikasi</li>\n</ol>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}.steps{display:flex;flex-wrap:wrap;gap:8px}.step{background:#fef7ec;border:1px solid #9a4a07;color:#0f1a24;padding:8px 12px;border-radius:6px;font-weight:600;font-size:14px}</style><div class=\"steps\"><span class=\"step\">1. Perencanaan</span><span class=\"step\">2. HTML5</span><span class=\"step\">3. Styling</span><span class=\"step\">4. JS ES6+</span><span class=\"step\">5. Pengujian</span><span class=\"step\">6. Git &amp; Deploy</span></div>",
        hasil: "Enam tahapan alur kerja pengembangan web modern tampil berurutan."
      }
    ]
  },
  {
    kode: "02",
    bab: "BAB II FONDASI HTML5",
    ringkasan: "Kerangka dokumen HTML5, elemen teks, tautan, multimedia, form modern, semantic HTML, dan studi kasus struktur website.",
    sub: [
      {
        id: "b2-1",
        nomor: "2.1",
        judul: "2.1 Struktur Dasar Dokumen HTML5",
        ringkasan: "Fungsi DOCTYPE, atribut lang, metadata charset UTF-8 dan viewport, serta pemuatan CSS dan skrip defer.",
        penjelasan: [
          "Setiap dokumen HTML5 dimulai dengan <!DOCTYPE html> agar browser memakai mode standar, diikuti <html lang=\"id\"> untuk memberi tahu mesin pencari dan pembaca layar mengenai bahasa dokumen. Elemen <head> menampung metadata penting seperti <meta charset=\"UTF-8\">, <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">, dan <title>.",
          "Tanpa tag viewport, browser ponsel akan merender halaman pada skala desktop sehingga desain responsif tidak bekerja sebagaimana mestinya. Berkas CSS dihubungkan di dalam <head>, sedangkan JavaScript dimuat sebelum penutup </body> atau memakai atribut defer agar tidak menghalangi tampilan awal."
        ],
        poinPenting: [
          "charset=\"UTF-8\" memastikan karakter dan simbol tampil akurat tanpa rusak.",
          "Tag meta viewport wajib ada agar breakpoint responsif bekerja pada layar ponsel dan tablet.",
          "Gunakan atribut defer pada tag script eksternal agar parsing HTML tidak terhambat."
        ],
        script: "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Dokumen HTML5</title>\n</head>\n<body>\n  <h1>Halo HTML5</h1>\n</body>\n</html>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:16px;background:#fffdf9;color:#0f1a24}h1{margin:0 0 8px;border-bottom:2px solid #b45309;padding-bottom:6px}</style><h1>Kerangka Dokumen HTML5</h1><p>Dokumen ini memakai <code>charset=&quot;UTF-8&quot;</code> dan <code>meta viewport</code> untuk tampilan responsif.</p>",
        hasil: "Judul utama HTML5 dengan paragraf penjelasan metadata dasar."
      },
      {
        id: "b2-2",
        nomor: "2.2",
        judul: "2.2 Elemen Teks, Heading, dan Paragraf",
        ringkasan: "Hierarki heading h1 sampai h6, paragraf, penekanan semantik strong/em, kutipan blockquote, dan inline code.",
        penjelasan: [
          "HTML menyediakan enam tingkat heading dari <h1> sampai <h6>. Satu halaman sebaiknya memiliki tepat satu <h1> sebagai judul utama, lalu subjudul disusun berurutan tanpa melompati tingkatan agar ramah SEO dan screen reader.",
          "Paragraf ditulis dengan <p>. Gunakan <strong> untuk teks penting dan <em> untuk penekanan intonasi karena keduanya membawa makna semantik, berbeda dengan <b> dan <i> yang hanya bersifat visual."
        ],
        poinPenting: [
          "<h1> hingga <h6>: judul dan subjudul bertingkat; satu <h1> per halaman.",
          "<strong> dan <em>: penekanan bermakna, lebih disarankan dibanding <b> dan <i>.",
          "<blockquote> untuk kutipan panjang, <code> untuk potongan kode, dan <hr> untuk pemisah tematik."
        ],
        script: "<article>\n  <h1>Dasar Tipografi HTML</h1>\n  <p>Gunakan <strong>strong</strong> untuk bagian penting dan <em>em</em> untuk penekanan.</p>\n  <blockquote>HTML menentukan makna, bukan sekadar gaya huruf.</blockquote>\n  <p>Tag kode ditulis dengan <code>&lt;code&gt;</code>.</p>\n</article>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}blockquote{margin:10px 0;padding:10px 14px;border-left:4px solid #9a4a07;background:#fef7ec}code{background:#ede8de;padding:2px 6px;border-radius:4px}</style><h2 style=\"margin-top:0\">Elemen Teks HTML5</h2><p>Gunakan <strong>strong</strong> untuk teks penting dan <em>em</em> untuk penekanan.</p><blockquote>HTML5 memisahkan makna konten dari gaya tampilan.</blockquote><p>Potongan kode: <code>&lt;p&gt;Paragraf&lt;/p&gt;</code></p>",
        hasil: "Contoh paragraf dengan teks tebal, miring, kutipan blockquote, dan inline code."
      },
      {
        id: "b2-3",
        nomor: "2.3",
        judul: "2.3 Hyperlink, List, dan Gambar",
        ringkasan: "Tautan internal/eksternal yang aman, tiga jenis daftar (ul, ol, dl), dan penyisipan gambar dengan alt wajib.",
        penjelasan: [
          "Hyperlink dibuat dengan elemen <a> dan atribut href. Tautan menuju situs luar yang dibuka di tab baru (target=\"_blank\") sebaiknya disertai rel=\"noopener noreferrer\" demi keamanan. Tautan internal dapat mengarah ke berkas lain maupun ke id bagian tertentu seperti href=\"#kontak\".",
          "Daftar HTML terdiri dari <ul> (tak berurut), <ol> (berurut), dan <dl> (daftar definisi). Gambar disisipkan dengan <img> dan wajib memiliki atribut alt deskriptif agar bermakna saat gambar gagal dimuat atau dibaca screen reader."
        ],
        poinPenting: [
          "Tautan eksternal tab baru wajib memakai rel=\"noopener noreferrer\".",
          "Tiga jenis daftar: <ul> (poin), <ol> (nomor), dan <dl>/<dt>/<dd> (istilah dan definisi).",
          "Setiap gambar bermakna wajib memakai atribut alt, width, dan height."
        ],
        script: "<a href=\"https://developer.mozilla.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Buka MDN Web Docs</a>\n<dl>\n  <dt>HTML5</dt>\n  <dd>Bahasa markup untuk menyusun struktur halaman web.</dd>\n</dl>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}dt{font-weight:700;color:#9a4a07}dd{margin:0 0 8px 16px}</style><p><a href=\"#definisi\">Lompat ke Definisi</a> | <a href=\"https://developer.mozilla.org/\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Web Docs</a></p><dl id=\"definisi\"><dt>HTML5</dt><dd>Kerangka semantik dokumen web.</dd><dt>Tailwind CSS</dt><dd>Framework utility-first untuk styling cepat.</dd></dl>",
        hasil: "Tautan internal/eksternal aman serta daftar definisi dl/dt/dd."
      },
      {
        id: "b2-4",
        nomor: "2.4",
        judul: "2.4 Multimedia (Audio, Video)",
        ringkasan: "Pemutaran media native dengan tag audio dan video, elemen source multi-format, poster, dan preload metadata.",
        penjelasan: [
          "HTML5 memutar berkas audio dan video secara bawaan tanpa plugin eksternal melalui tag <audio> dan <video>. Atribut controls menampilkan tombol putar, jeda, dan volume bawaan browser, sementara elemen <source> di dalamnya menyediakan beberapa format cadangan agar browser memilih format yang didukung.",
          "Atribut poster menampilkan gambar sampul sebelum video diputar dan preload=\"metadata\" menghemat kuota dengan hanya memuat durasi serta informasi dasar. Hindari autoplay bersuara karena mengganggu pengguna dan umumnya diblokir browser."
        ],
        poinPenting: [
          "Gunakan controls dan beberapa <source> (misalnya MP4 dan WebM) demi kompatibilitas lintas browser.",
          "Tambahkan preload=\"metadata\" agar halaman tetap ringan saat pertama kali dibuka.",
          "Sediakan teks cadangan di dalam tag <video>/<audio> bagi browser yang tidak mendukung."
        ],
        script: "<video controls width=\"480\" preload=\"metadata\" poster=\"sampul.jpg\">\n  <source src=\"demo.mp4\" type=\"video/mp4\">\n  <source src=\"demo.webm\" type=\"video/webm\">\n  Browser Anda tidak mendukung pemutar video HTML5.\n</video>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}.note{background:#ede8de;padding:12px;border-radius:8px;border:1px solid #7c7265}</style><div class=\"note\"><strong>Contoh Struktur Tag Multimedia:</strong><br>Elemen <code>&lt;audio controls&gt;</code> dan <code>&lt;video controls preload=&quot;metadata&quot;&gt;</code> menampilkan kontrol pemutar bawaan browser.<br><br><audio controls style=\"width:100%\">Browser tidak mendukung audio.</audio></div>",
        hasil: "Pemutar audio bawaan browser beserta catatan praktik preload metadata."
      },
      {
        id: "b2-5",
        nomor: "2.5",
        judul: "2.5 Elemen Form dan Input Modern (email, date, number)",
        ringkasan: "Pemasangan label eksplisit, tipe input modern HTML5, dan atribut validasi bawaan sebelum submit.",
        penjelasan: [
          "Elemen <form> mengumpulkan masukan pengguna, dan setiap kontrol input harus dipasangkan dengan <label for=\"...\"> agar area klik lebih luas dan terbaca jelas oleh pembaca layar. HTML5 menghadirkan tipe input modern seperti email, date, number, tel, url, dan range.",
          "Atribut seperti required, minlength, maxlength, min, max, dan pattern mengaktifkan validasi dasar langsung di browser, yang kemudian dapat diperkuat dengan validasi JavaScript dinamis dan validasi sisi server."
        ],
        poinPenting: [
          "Tipe email memvalidasi format alamat surel; date membuka pemilih tanggal bawaan; number membatasi angka min/max.",
          "Tipe tel memunculkan keyboard numerik di ponsel; url memeriksa format alamat web; range menampilkan slider nilai.",
          "Validasi HTML5 bawaan cepat dipasang dan bekerja bahkan jika JavaScript sedang nonaktif."
        ],
        script: "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" type=\"email\" required>\n  <label for=\"tgl\">Tanggal Lahir</label>\n  <input id=\"tgl\" type=\"date\" required>\n  <label for=\"umur\">Semester (1-8)</label>\n  <input id=\"umur\" type=\"number\" min=\"1\" max=\"8\" required>\n  <button type=\"submit\">Kirim</button>\n</form>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}label{display:block;font-weight:600;margin-top:8px}input{width:100%;padding:8px;margin-top:4px;border:1.5px solid #7c7265;border-radius:6px;box-sizing:border-box}button{margin-top:12px;padding:9px 14px;background:#9a4a07;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer}</style><form onsubmit=\"event.preventDefault();document.getElementById('out').textContent='Form valid dan siap diproses!';\"><label for=\"em\">Email</label><input id=\"em\" type=\"email\" placeholder=\"nama@contoh.com\" required><label for=\"tg\">Tanggal</label><input id=\"tg\" type=\"date\" required><label for=\"sm\">Semester (1-8)</label><input id=\"sm\" type=\"number\" min=\"1\" max=\"8\" value=\"5\" required><button type=\"submit\">Uji Validasi HTML5</button><p id=\"out\" style=\"font-weight:600;color:#166534\"></p></form>",
        hasil: "Form interaktif dengan validasi tipe email, date, dan rentang number 1 sampai 8."
      },
      {
        id: "b2-6",
        nomor: "2.6",
        judul: "2.6 Semantic HTML (header, nav, section, article, footer, aside)",
        ringkasan: "Menggantikan div generik dengan landmark semantik bermakna untuk keterbacaan kode, SEO, dan aksesibilitas.",
        penjelasan: [
          "Semantic HTML berarti memilih tag yang namanya menggambarkan fungsi konten. Alih-alih membungkus seluruh tata letak dengan <div>, tag <header>, <nav>, <main>, <section>, <article>, <aside>, dan <footer> memberi tahu browser dan screen reader peran tiap bagian.",
          "Pengguna disabilitas netra dapat langsung melompat ke <main> tanpa mendengar navigasi berulang, sementara mesin pencari lebih akurat mengenali topik inti halaman dibanding konten samping di <aside>."
        ],
        poinPenting: [
          "<header> kepala halaman/seksi; <nav> kumpulan tautan navigasi; <main> konten inti (satu per halaman).",
          "<section> kelompok konten bertema dengan judul; <article> konten mandiri seperti berita atau kartu.",
          "<aside> konten pendukung di samping konten utama; <footer> kaki halaman atau kaki seksi."
        ],
        script: "<header><h1>Nama Situs</h1><nav><a href=\"#utama\">Utama</a></nav></header>\n<main id=\"utama\">\n  <article><h2>Judul Artikel</h2><p>Isi mandiri.</p></article>\n  <aside><h3>Info Terkait</h3></aside>\n</main>\n<footer><p>&copy; 2026 Kelompok 3</p></footer>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:10px;background:#f7f4ee;color:#0f1a24}header,footer{background:#0f1a24;color:#f7f4ee;padding:10px 12px;border-radius:6px}.mid{display:grid;grid-template-columns:2fr 1fr;gap:8px;margin:8px 0}article,aside{background:#fffdf9;border:1px solid #7c7265;padding:10px;border-radius:6px}</style><header><strong>&lt;header&gt;</strong> + &lt;nav&gt;</header><div class=\"mid\"><article><strong>&lt;main&gt; / &lt;article&gt;</strong><p style=\"margin:6px 0 0\">Konten utama halaman.</p></article><aside><strong>&lt;aside&gt;</strong><p style=\"margin:6px 0 0\">Info pendukung.</p></aside></div><footer><strong>&lt;footer&gt;</strong> Hak Cipta Kelompok 3</footer>",
        hasil: "Diagram visual tata letak landmark semantik header, main/article, aside, dan footer."
      },
      {
        id: "b2-7",
        nomor: "2.7",
        judul: "2.7 Studi Kasus: Membuat Struktur Website Sederhana",
        ringkasan: "Penerapan utuh HTML5 semantik pada website Komunitas Belajar Web sebelum diberi styling CSS.",
        penjelasan: [
          "Studi kasus penutup BAB II membangun struktur halaman website Komunitas Belajar Web (folder 01-struktur-website pada makalah) yang mencakup header dengan navigasi, seksi tentang komunitas, daftar materi, formulir pendaftaran anggota, dan footer.",
          "Pada tahap ini CSS dan JavaScript belum ditambahkan dengan tujuan memastikan struktur dokumen, hierarki heading, dan formulir sudah benar serta terbaca rapi dengan gaya bawaan browser sebelum diberi tampilan visual."
        ],
        poinPenting: [
          "Memastikan seluruh bagian penting (navigasi, informasi, daftar materi, form, footer) bekerja hanya dengan HTML5.",
          "Menjadi fondasi prinsip progressive enhancement sebelum styling Tailwind CSS diterapkan.",
          "Setiap seksi diberi atribut id agar tautan navigasi di header bisa melompat langsung ke bagian terkait."
        ],
        script: "<header>\n  <h1>Komunitas Belajar Web</h1>\n  <nav><a href=\"#tentang\">Tentang</a> | <a href=\"#daftar\">Daftar</a></nav>\n</header>\n<main>\n  <section id=\"tentang\"><h2>Tentang Kami</h2><p>Belajar HTML5, CSS, dan JS bersama.</p></section>\n  <section id=\"daftar\"><h2>Pendaftaran</h2><form><input type=\"email\" required><button>Gabung</button></form></section>\n</main>",
        liveHtml: "<style>body{font-family:Georgia,serif;padding:14px;background:#fffdf9;color:#0f1a24}nav a{margin-right:10px;color:#9a4a07}section{margin:14px 0;padding-top:8px;border-top:1px solid #d6cfc2}</style><header><h1 style=\"margin:0 0 6px;font-size:1.3rem\">Komunitas Belajar Web</h1><nav><a href=\"#tentang\">Tentang</a><a href=\"#materi\">Materi</a><a href=\"#daftar\">Daftar</a></nav></header><main><section id=\"tentang\"><h2 style=\"margin:0 0 4px;font-size:1.05rem\">Tentang Komunitas</h2><p style=\"margin:0\">Wadah belajar HTML5, Tailwind CSS, dan JavaScript ES6+ mahasiswa Informatika.</p></section><section id=\"materi\"><h2 style=\"margin:0 0 4px;font-size:1.05rem\">Topik Belajar</h2><ul><li>Fondasi HTML5 Semantik</li><li>Tailwind CSS Responsif</li><li>JavaScript ES6+</li></ul></section></main><footer><small>&copy; 2026 Komunitas Belajar Web</small></footer>",
        hasil: "Struktur utuh website Komunitas Belajar Web lengkap dengan navigasi anchor dan seksi semantik."
      }
    ]
  },
  {
    kode: "03",
    bab: "BAB III STYLING MODERN DENGAN TAILWIND CSS",
    ringkasan: "Konsep utility-first, instalasi CDN dan NPM v4, Flexbox/Grid, tipografi dan warna, breakpoints responsif, komponen, tema, dan landing page KopiKita.",
    sub: [
      {
        id: "b3-1",
        nomor: "3.1",
        judul: "3.1 Pengenalan Tailwind CSS: Utility-First Framework",
        ringkasan: "Menyusun antarmuka dari kelas utilitas kecil, varian responsif/interaksi, dan mesin compiler Just-In-Time (JIT).",
        penjelasan: [
          "Tailwind CSS menerapkan pendekatan utility-first: alih-alih membuat banyak nama kelas kustom di berkas CSS terpisah, pengembang menyusun kelas tunggal yang terukur langsung di HTML seperti p-4, bg-blue-600, dan rounded-lg. Seluruh spasi, ukuran huruf, dan warna mengikuti satu skala desain yang konsisten.",
          "Tailwind dilengkapi varian keadaan (hover:, focus:, dark:) dan mesin compiler Just-In-Time (JIT) yang memindai berkas proyek secara real-time lalu hanya menghasilkan CSS untuk kelas yang benar-benar digunakan sehingga berkas produksi sangat ramping."
        ],
        poinPenting: [
          "Menghilangkan kesulitan menamai kelas abstrak seperti .card-wrapper-inner.",
          "Mendukung prefiks keadaan seperti hover:, focus:, active:, dan dark: langsung pada markup.",
          "Mesin JIT memastikan ukuran berkas CSS produksi tetap sangat kecil meski proyek membesar."
        ],
        script: "<!-- Perbandingan Tailwind utility-first -->\n<button class=\"px-4 py-2 bg-amber-700 text-white font-semibold rounded-lg hover:bg-amber-800\">\n  Simpan Perubahan\n</button>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:16px;background:#fffdf9;color:#0f1a24}.tw-btn{padding:10px 16px;background:#9a4a07;color:#fffdf9;font-weight:600;border:0;border-radius:8px;cursor:pointer}.tw-btn:hover{background:#7c3a05}.code-pill{display:inline-block;margin-top:10px;padding:6px 10px;background:#ede8de;border-radius:6px;font-family:monospace;font-size:12px}</style><button class=\"tw-btn\" type=\"button\">Contoh Tombol Utility-First</button><br><span class=\"code-pill\">class=&quot;px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800&quot;</span>",
        hasil: "Tombol dengan efek hover yang merepresentasikan kombinasi kelas utilitas Tailwind."
      },
      {
        id: "b3-2",
        nomor: "3.2",
        judul: "3.2 Instalasi dan Konfigurasi Tailwind (CDN dan NPM)",
        ringkasan: "Perbandingan cepat pakai CDN untuk belajar dengan instalasi NPM CLI Tailwind v4 berbasis @import \"tailwindcss\".",
        penjelasan: [
          "Tailwind CSS dapat digunakan lewat dua jalur. Pertama melalui CDN dengan satu tag <script> di <head>, cocok untuk belajar dan prototipe cepat tanpa instalasi, namun kurang ideal untuk produksi karena kompilasi berjalan di browser.",
          "Kedua melalui NPM pada proyek sungguhan. Pada Tailwind v4, arsitektur menjadi jauh lebih ringkas: cukup pasang paket tailwindcss dan @tailwindcss/cli, tulis @import \"tailwindcss\"; pada src/input.css, lalu jalankan perintah CLI watch untuk menghasilkan berkas output.css terkompresi."
        ],
        poinPenting: [
          "CDN: cepat untuk eksperimen tanpa Node.js, cukup satu baris skrip di <head>.",
          "NPM Tailwind v4: tidak mewajibkan tailwind.config.js terpisah, cukup @import \"tailwindcss\"; di berkas CSS.",
          "Perintah build watch memantau perubahan HTML/JS dan hanya mengompilasi kelas yang dipakai."
        ],
        script: "# Instalasi Tailwind CSS v4 melalui NPM\nnpm install tailwindcss @tailwindcss/cli\n\n/* src/input.css */\n@import \"tailwindcss\";\n\n# Menjalankan build watch\nnpx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}table{width:100%;border-collapse:collapse}th,td{border:1px solid #7c7265;padding:8px;text-align:left}th{background:#ede8de}</style><table><thead><tr><th>Metode</th><th>Kelebihan</th><th>Cocok Untuk</th></tr></thead><tbody><tr><td><strong>CDN</strong></td><td>Tanpa instalasi, langsung jalan</td><td>Belajar &amp; prototipe cepat</td></tr><tr><td><strong>NPM (v4 CLI)</strong></td><td>Output CSS kecil &amp; kustomisasi @theme</td><td>Proyek produksi nyata</td></tr></tbody></table>",
        hasil: "Tabel perbandingan jalur instalasi Tailwind CSS CDN vs NPM CLI v4."
      },
      {
        id: "b3-3",
        nomor: "3.3",
        judul: "3.3 Sistem Layout: Flexbox dan Grid di Tailwind",
        ringkasan: "Tata letak satu dimensi dengan flex/justify/items dan dua dimensi dengan grid-cols, gap, serta col-span.",
        penjelasan: [
          "Tata letak modern bertumpu pada Flexbox untuk susunan satu dimensi (baris atau kolom) dan CSS Grid untuk susunan dua dimensi. Di Tailwind, kelas flex menyusun anak sejajar, justify-between membagi jarak pada sumbu utama, dan items-center meratakan pada sumbu silang.",
          "Pada Grid, kombinasi grid, grid-cols-3, gap-4, dan col-span-2 memudahkan pembuatan susunan kartu maupun tata letak dashboard tanpa menulis aturan grid CSS manual."
        ],
        poinPenting: [
          "Flexbox: flex, flex-col, justify-between, items-center, gap-4.",
          "Grid: grid, grid-cols-1 hingga grid-cols-12, gap-4 (1 rem), col-span-2.",
          "Kombinasi flex dan grid mencakup hampir seluruh kebutuhan tata letak halaman modern."
        ],
        script: "<div class=\"flex items-center justify-between p-4\">\n  <span>Logo</span>\n  <nav class=\"flex gap-4\"><a href=\"#\">Home</a><a href=\"#\">Materi</a></nav>\n</div>\n<div class=\"grid grid-cols-3 gap-4\">\n  <div class=\"col-span-2\">Konten Utama</div>\n  <div>Sidebar</div>\n</div>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.bar{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#0f1a24;color:#f7f4ee;border-radius:6px;margin-bottom:10px}.grid{display:grid;grid-template-columns:2fr 1fr;gap:10px}.cell{background:#fffdf9;border:1.5px solid #7c7265;padding:12px;border-radius:6px}</style><div class=\"bar\"><strong>Flexbox Bar</strong><span>justify-between</span></div><div class=\"grid\"><div class=\"cell\"><strong>col-span-2</strong><br>Area konten utama</div><div class=\"cell\"><strong>1 kolom</strong><br>Sidebar</div></div>",
        hasil: "Bar navigasi Flexbox di atas tata letak CSS Grid dua area (2fr dan 1fr)."
      },
      {
        id: "b3-4",
        nomor: "3.4",
        judul: "3.4 Typography, Spacing, dan Warna",
        ringkasan: "Skala huruf text-*, jarak kelipatan 0,25 rem, keluarga warna 50 sampai 950, modifier opacity, dan kontras baca.",
        penjelasan: [
          "Tailwind mengatur ukuran teks melalui skala text-sm hingga text-6xl, ketebalan font-light sampai font-bold, serta spasi huruf tracking-*. Jarak memakai kelipatan 0,25 rem (4 px): p-1 = 4 px, p-2 = 8 px, p-4 = 16 px, p-8 = 32 px, sehingga jarak antar elemen selalu selaras.",
          "Palet warna memakai tingkat 50 (sangat terang) hingga 950 (sangat gelap) dengan awalan text-, bg-, dan border-, serta mendukung transparansi cepat seperti bg-blue-500/20. Kombinasi teks gelap (900) di atas latar terang (50) menjaga keterbacaan tinggi."
        ],
        poinPenting: [
          "Skala spacing konsisten: p-1 (4px), p-2 (8px), p-4 (16px), p-8 (32px), p-16 (64px).",
          "Modifier transparansi bawaan: tambahkan garis miring nilai persen seperti bg-slate-900/50.",
          "Hindari teks abu-abu muda di atas latar putih karena menurunkan kontras baca."
        ],
        script: "<div class=\"p-6 bg-slate-50 text-slate-900 rounded-lg border border-slate-300\">\n  <h2 class=\"text-2xl font-bold tracking-tight\">Skala Tipografi</h2>\n  <p class=\"mt-2 text-slate-600 leading-relaxed\">Spasi p-6 bernilai 1.5 rem (24 px).</p>\n</div>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}.swatches{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.sw{padding:10px 12px;border-radius:6px;font-size:12px;font-weight:700}</style><h3 style=\"margin:0 0 6px\">Skala Spasi &amp; Warna (50 - 950)</h3><p style=\"margin:0;color:#475569\">Kelipatan 4px menjaga ritme spasi tetap teratur.</p><div class=\"swatches\"><span class=\"sw\" style=\"background:#f7f4ee;color:#0f1a24;border:1px solid #7c7265\">Paper 50</span><span class=\"sw\" style=\"background:#9a4a07;color:#fffdf9\">Amber 700</span><span class=\"sw\" style=\"background:#0f1a24;color:#f7f4ee\">Slate 950</span></div>",
        hasil: "Pratinjau hierarki teks serta sampel warna berkontras tinggi."
      },
      {
        id: "b3-5",
        nomor: "3.5",
        judul: "3.5 Responsive Design dengan Breakpoints Tailwind",
        ringkasan: "Pola mobile-first dengan lima titik henti bawaan sm (640px), md (768px), lg (1024px), xl (1280px), dan 2xl (1536px).",
        penjelasan: [
          "Tailwind menerapkan desain mobile-first: kelas tanpa awalan berlaku untuk ponsel, sedangkan awalan sm:, md:, lg:, xl:, dan 2xl: aktif mulai lebar minimum tersebut ke atas. Contohnya grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mengubah jumlah kolom secara otomatis dari ponsel ke desktop.",
          "Awalan breakpoint juga dapat digabung dengan varian interaksi seperti md:hover:bg-blue-600 serta penyesuaian ukuran judul (text-2xl md:text-4xl lg:text-5xl) agar nyaman di setiap layar."
        ],
        poinPenting: [
          "sm: >= 640px (ponsel lanskap), md: >= 768px (tablet), lg: >= 1024px (laptop).",
          "xl: >= 1280px (desktop), 2xl: >= 1536px (layar sangat lebar).",
          "Prioritaskan konten utama untuk tampilan 1 kolom ponsel lebih dulu sebelum melebarkan grid."
        ],
        script: "<section class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4\">\n  <div class=\"p-4 border rounded\">Kartu 1</div>\n  <div class=\"p-4 border rounded\">Kartu 2</div>\n  <div class=\"p-4 border rounded\">Kartu 3</div>\n</section>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.rgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.card{background:#fffdf9;border:1.5px solid #7c7265;padding:12px;border-radius:8px;text-align:center;font-weight:600}</style><div class=\"rgrid\"><div class=\"card\">Kartu 1<br><small>sm: 640px</small></div><div class=\"card\">Kartu 2<br><small>md: 768px</small></div><div class=\"card\">Kartu 3<br><small>lg: 1024px</small></div></div>",
        hasil: "Tiga kartu responsif yang menyusun ulang kolom sesuai lebar area preview."
      },
      {
        id: "b3-6",
        nomor: "3.6",
        judul: "3.6 Komponen Praktis (Navbar, Card, Button, Footer)",
        ringkasan: "Menyusun komponen antarmuka umum dari kombinasi utility class beserta varian hover dan focus.",
        penjelasan: [
          "Meskipun Tailwind tidak memaksakan bentuk komponen bawaan seperti Bootstrap, komponen standar seperti navbar, kartu informasi, tombol interaktif, dan footer dapat dirakit cepat dari kombinasi utility class.",
          "Penambahan prefiks hover: dan focus: memastikan tiap komponen memberi umpan balik visual yang jelas saat dilalui kursor maupun difokuskan dengan keyboard."
        ],
        poinPenting: [
          "Navbar memakai flex justify-between items-center dan jarak antar tautan gap-6.",
          "Card memadukan latar terang, border halus, rounded-xl, dan padding p-6.",
          "Tombol wajib menyertakan keadaan hover:, active:, dan focus:ring yang terlihat jelas."
        ],
        script: "<article class=\"p-5 bg-white border border-stone-300 rounded-xl\">\n  <h3 class=\"text-lg font-bold\">Komponen Kartu</h3>\n  <p class=\"mt-1 text-slate-600\">Disusun sepenuhnya dari kelas utilitas.</p>\n  <button class=\"mt-4 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800\">Detail</button>\n</article>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.nav{display:flex;justify-content:space-between;background:#0f1a24;color:#f7f4ee;padding:10px 14px;border-radius:8px;margin-bottom:10px}.card{background:#fffdf9;border:1.5px solid #7c7265;padding:14px;border-radius:8px}.btn{margin-top:8px;padding:8px 14px;background:#9a4a07;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer}</style><div class=\"nav\"><strong>Brand</strong><span>Menu | Kontak</span></div><div class=\"card\"><h3 style=\"margin:0 0 4px\">Komponen Kartu</h3><p style=\"margin:0;color:#475569\">Gabungan navbar, kartu, dan tombol interaktif.</p><button class=\"btn\" type=\"button\">Aksi Kartu</button></div>",
        hasil: "Rangkaian komponen praktis navbar, kartu, dan tombol dalam satu pratinjau."
      },
      {
        id: "b3-7",
        nomor: "3.7",
        judul: "3.7 Kustomisasi Tema dan Plugin Tailwind",
        ringkasan: "Mendefinisikan token desain dengan direktif @theme di Tailwind v4, nilai arbitrer [..], dan plugin typography.",
        penjelasan: [
          "Pada Tailwind v4, kustomisasi tema dilakukan langsung di berkas CSS menggunakan direktif @theme, bukan lagi berkas konfigurasi JavaScript terpisah. Variabel seperti --color-brand-500 otomatis menghasilkan kelas bg-brand-500 dan text-brand-500.",
          "Untuk kebutuhan khusus di luar skala standar, Tailwind menyediakan sintaks nilai arbitrer dengan kurung siku seperti w-[350px] atau bg-[#1da1f2], serta plugin resmi seperti @tailwindcss/typography (kelas prose) untuk merapikan artikel panjang."
        ],
        poinPenting: [
          "@theme memusatkan palet merek dan font kustom langsung di berkas input.css.",
          "Nilai arbitrer seperti w-[350px] dipakai seperlunya saat skala bawaan tidak mencukupi.",
          "Plugin @tailwindcss/typography memberi tata huruf otomatis pada konten artikel melalui kelas prose."
        ],
        script: "@import \"tailwindcss\";\n@plugin \"@tailwindcss/typography\";\n\n@theme {\n  --color-brand-600: #9a4a07;\n  --font-display: \"Newsreader\", Georgia, serif;\n}",
        liveHtml: "<style>:root{--brand:#9a4a07;--ink:#0f1a24}body{font-family:Georgia,serif;padding:14px;background:#fffdf9;color:var(--ink)}.banner{border-left:4px solid var(--brand);padding:10px 14px;background:#fef7ec}</style><div class=\"banner\"><strong>Token @theme kustom aktif</strong><p style=\"margin:6px 0 0\">Warna merek dan tipografi dipusatkan lewat variabel CSS.</p></div>",
        hasil: "Tampilan kotak artikel memakai token warna dan font kustom."
      },
      {
        id: "b3-8",
        nomor: "3.8",
        judul: "3.8 Studi Kasus: Membangun Landing Page Responsif dengan Tailwind",
        ringkasan: "Membangun landing page KopiKita (navbar, hero, 3 kartu keunggulan, footer) yang responsif di desktop dan ponsel 390px.",
        penjelasan: [
          "Studi kasus penutup BAB III membangun landing page produk fiktif KopiKita (folder 02-landing-tailwind) berisi navbar, bagian hero, tiga kartu keunggulan dalam grid md:grid-cols-3, dan footer.",
          "Pada layar desktop ketiga kartu keunggulan berjejer dalam tiga kolom, sedangkan pada layar ponsel 390px kartu otomatis tersusun satu kolom dan ukuran judul menyesuaikan agar tetap nyaman dibaca tanpa gulir menyamping."
        ],
        poinPenting: [
          "Menggabungkan struktur semantik BAB II dengan utility class Tailwind dari BAB III.",
          "Grid grid-cols-1 md:grid-cols-3 menangani transisi 1 kolom ponsel ke 3 kolom desktop secara otomatis.",
          "Dapat dijalankan langsung lewat CDN maupun hasil build CLI Tailwind."
        ],
        script: "<section class=\"bg-stone-900 text-amber-50 p-8 rounded-xl\">\n  <h1 class=\"text-3xl md:text-4xl font-bold\">KopiKita Nusantara</h1>\n  <p class=\"mt-2 text-stone-300\">Biji kopi pilihan diseduh segar setiap hari.</p>\n</section>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:10px;background:#f7f4ee;color:#0f1a24}.hero{background:#0f1a24;color:#f7f4ee;padding:18px;border-radius:8px;border-bottom:3px solid #b45309;margin-bottom:10px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.feat{background:#fffdf9;border:1px solid #7c7265;padding:10px;border-radius:6px}</style><div class=\"hero\"><h2 style=\"margin:0 0 4px\">KopiKita</h2><p style=\"margin:0;color:#cbd5e1;font-size:14px\">Landing page responsif studi kasus BAB III.</p></div><div class=\"grid\"><div class=\"feat\"><strong>Biji Pilihan</strong><br><small>Roasting segar</small></div><div class=\"feat\"><strong>Pengiriman Cepat</strong><br><small>Kemasan kedap</small></div><div class=\"feat\"><strong>Harga Terjangkau</strong><br><small>Langsung petani</small></div></div>",
        hasil: "Miniatur landing page KopiKita dengan hero gelap dan 3 kartu keunggulan responsif."
      }
    ]
  },
  {
    kode: "04",
    bab: "BAB IV JAVASCRIPT ES6+: DASAR HINGGA INTERAKTIVITAS",
    ringkasan: "Evolusi ES6+, let/const, arrow function, array methods modern, DOM querySelector, event handling, Fetch API, ES Modules, dan form validasi dinamis.",
    sub: [
      {
        id: "b4-1",
        nomor: "4.1",
        judul: "4.1 Evolusi JavaScript: dari ES5 ke ES6+",
        ringkasan: "Standar ECMAScript 2015 (ES6) hingga pembaruan tahunan yang menyederhanakan sintaks dan pemrograman asinkron.",
        penjelasan: [
          "JavaScript distandarkan oleh Ecma International sebagai ECMAScript (ES). Setelah ES5 (2009), lompatan terbesar terjadi pada ES2015 (ES6) yang memperkenalkan let, const, arrow function, class, template literal, dan module. Istilah ES6+ merujuk pada fitur ES6 beserta pembaruan tahunan berikutnya termasuk async/await.",
          "Seluruh browser modern sudah mendukung sintaks ES6+ secara langsung tanpa transpiler, sedangkan Babel hanya diperlukan apabila aplikasi harus mendukung browser sangat lawas."
        ],
        poinPenting: [
          "Variabel: var digantikan const dan let; Fungsi: function() menjadi arrow a => a * 2.",
          "String: penggabungan \"+\" digantikan template literal `Halo ${nama}`.",
          "Asinkron: callback bertingkat digantikan Promise dan async/await."
        ],
        script: "// ES5 vs ES6+\nconst nama = \"Kelompok 3\";\nconst gandakan = a => a * 2;\nconsole.log(`Halo ${nama}, hasil: ${gandakan(5)}`);",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}code{background:#ede8de;padding:2px 6px;border-radius:4px}</style><p id=\"esOut\"></p><script>const nama='Kelompok 3';const gandakan=a=>a*2;document.getElementById('esOut').innerHTML=`<strong>Output ES6+:</strong> Halo ${nama}, hasil <code>gandakan(5)</code> adalah <strong>${gandakan(5)}</strong>.`;</script>",
        hasil: "Teks hasil eksekusi arrow function dan template literal ES6+."
      },
      {
        id: "b4-2",
        nomor: "4.2",
        judul: "4.2 Variabel (let, const) dan Scope",
        ringkasan: "Perbedaan block scope let/const terhadap var serta sifat referensi tetap pada objek const.",
        penjelasan: [
          "Kata kunci let dan const menggantikan var dengan aturan block scope, artinya variabel hanya dikenali di dalam blok kurung kurawal tempat ia dideklarasikan. Gunakan const sebagai pilihan utama untuk nilai yang tidak ditetapkan ulang, dan gunakan let hanya ketika nilai perlu diubah.",
          "Penting dipahami bahwa const mengunci referensinya, bukan membekukan isi objek atau array. Properti objek dan elemen array yang dideklarasikan dengan const tetap dapat diperbarui."
        ],
        poinPenting: [
          "Gunakan const secara default, gunakan let hanya jika variabel akan di-assign ulang.",
          "var memiliki function scope dan hoisting yang sering memicu bug tersembunyi.",
          "Isi array/objek const masih dapat diubah (misalnya daftar.push()), tetapi variabelnya tidak bisa diganti array baru."
        ],
        script: "const anggota = [\"Dava\", \"Nasya\"];\nanggota.push(\"Ahmad\"); // Diperbolehkan karena referensi tetap sama\nlet total = anggota.length;\nconsole.log(anggota, total);",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}</style><div id=\"scopeOut\"></div><script>const anggota=['Mochamad Dava Dinata','Nasya Aprillia'];anggota.push('Ahmad Rizky Saputra');let jumlah=anggota.length;document.getElementById('scopeOut').innerHTML=`<strong>Daftar const (setelah push):</strong> ${anggota.join(', ')}<br><strong>Total (let):</strong> ${jumlah} orang`;</script>",
        hasil: "Menampilkan 3 anggota setelah push pada array const beserta jumlahnya."
      },
      {
        id: "b4-3",
        nomor: "4.3",
        judul: "4.3 Arrow Function, Template Literals, Destructuring",
        ringkasan: "Penulisan fungsi ringkas (=>), penyisipan ekspresi backtick ${...}, dan pembongkaran properti objek/array.",
        penjelasan: [
          "Arrow function mempersingkat penulisan fungsi dengan tanda =>, dapat menghilangkan return untuk satu ekspresi, serta tidak mengikat nilai this sendiri sehingga cocok untuk callback.",
          "Template literal menggunakan tanda backtick (`) untuk menyisipkan ekspresi ${...} dan string multibaris. Destructuring memecah properti objek atau elemen array menjadi variabel terpisah dalam satu baris beserta dukungan nilai bawaan."
        ],
        poinPenting: [
          "Arrow function ringkas: const luas = (p, l) => p * l;",
          "Template literal menghindari penggabungan tanda tambah (+) yang panjang dan rawan salah.",
          "Destructuring objek: const { nama, nim, kelas = \"05TPLP019\" } = mahasiswa;"
        ],
        script: "const mhs = { nama: \"Nasya Aprillia\", nim: \"241011400768\" };\nconst { nama, nim, kelas = \"05TPLP019\" } = mhs;\nconst sapa = (n, k) => `${n} (NIM ${nim}) - Kelas ${k}`;\nconsole.log(sapa(nama, kelas));",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}</style><p id=\"destOut\"></p><script>const mhs={nama:'Nasya Aprillia',nim:'241011400768'};const {nama,nim,kelas='05TPLP019'}=mhs;const format=(n,id,k)=>`${n} | NIM ${id} | Kelas ${k}`;document.getElementById('destOut').textContent=format(nama,nim,kelas);</script>",
        hasil: "Baris identitas mahasiswa hasil destructuring dan template literal."
      },
      {
        id: "b4-4",
        nomor: "4.4",
        judul: "4.4 Array dan Object Methods Modern (map, filter, reduce, spread)",
        ringkasan: "Pengolahan data fungsional tanpa mengubah array asli menggunakan map, filter, reduce, spread (...), dan Object.entries.",
        penjelasan: [
          "Metode array fungsional menjadikan pengolahan daftar data bersih dan mudah diprediksi: map() memetakan tiap elemen ke bentuk baru, filter() menyaring elemen sesuai syarat, dan reduce() menggabungkan seluruh elemen menjadi satu nilai ringkas tanpa mengubah array asal.",
          "Operator spread (...) menyalin atau menggabungkan array dan objek, sedangkan Object.keys(), Object.values(), serta Object.entries() mengubah objek menjadi array agar dapat diolah dengan metode yang sama."
        ],
        poinPenting: [
          "map() mengembalikan array baru berukuran sama; filter() menyaring sesuai kondisi boolean.",
          "reduce() cocok menghitung total nilai, jumlah item, atau pengelompokan data.",
          "Spread [...] / {...} membuat salinan dangkal agar data asli tidak termutasi tidak sengaja."
        ],
        script: "const nilai = [85, 70, 92, 65, 88];\nconst lulus = nilai.filter(n => n >= 75);\nconst rata = lulus.reduce((acc, n) => acc + n, 0) / lulus.length;\nconsole.log({ lulus, rata });",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}</style><div id=\"arrOut\"></div><script>const nilai=[85,70,92,65,88];const lulus=nilai.filter(n=>n>=75);const rata=(lulus.reduce((a,b)=>a+b,0)/lulus.length).toFixed(1);document.getElementById('arrOut').innerHTML=`Nilai awal: [${nilai.join(', ')}]<br>Lulus (&gt;=75): <strong>[${lulus.join(', ')}]</strong><br>Rata-rata lulus: <strong>${rata}</strong>`;</script>",
        hasil: "Menampilkan daftar nilai yang lulus filter dan nilai rata-rata dari reduce."
      },
      {
        id: "b4-5",
        nomor: "4.5",
        judul: "4.5 DOM Manipulation dengan Query Selector",
        ringkasan: "Memilih elemen via querySelector/querySelectorAll, mengubah textContent/classList, dan membuat node dengan createElement.",
        penjelasan: [
          "Document Object Model (DOM) merepresentasikan struktur HTML sebagai pohon objek yang dapat diakses JavaScript. Elemen dipilih menggunakan document.querySelector() untuk satu elemen pertama atau document.querySelectorAll() untuk semua elemen yang cocok dengan selektor CSS.",
          "Isi elemen dapat diubah lewat textContent atau innerHTML, kelas diatur melalui classList (add, remove, toggle), dan elemen baru dibuat dengan document.createElement() lalu ditambahkan memakai append(). Gunakan textContent untuk teks masukan pengguna demi mencegah risiko XSS."
        ],
        poinPenting: [
          "querySelector menerima selektor CSS lengkap seperti #id, .kelas, atau nav a[aria-current].",
          "Pilih textContent dibanding innerHTML ketika menampilkan teks dari pengguna untuk keamanan XSS.",
          "classList.toggle() sangat efektif mengatur status aktif, buka/tutup, dan pergantian tema."
        ],
        script: "const daftar = document.querySelector(\"#list\");\nconst item = document.createElement(\"li\");\nitem.textContent = \"Elemen baru dari JavaScript\";\ndaftar.append(item);",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}button{padding:8px 12px;background:#9a4a07;color:#fff;border:0;border-radius:6px;cursor:pointer;font-weight:600}</style><button id=\"addBtn\" type=\"button\">Tambah Item DOM</button><ul id=\"domList\"><li>Item awal 1</li></ul><script>let no=1;document.querySelector('#addBtn').addEventListener('click',()=>{no++;const li=document.createElement('li');li.textContent='Item dinamis ke-'+no;document.querySelector('#domList').append(li);});</script>",
        hasil: "Tombol yang menambahkan elemen <li> baru ke dalam daftar setiap kali diklik."
      },
      {
        id: "b4-6",
        nomor: "4.6",
        judul: "4.6 Event Handling (click, input, form submit)",
        ringkasan: "Menangani aksi pengguna dengan addEventListener, event.target, dan event.preventDefault() pada formulir.",
        penjelasan: [
          "Event adalah peristiwa yang dipicu oleh interaksi pengguna atau browser seperti klik tombol, pengetikan pada kolom input, dan pengiriman formulir. Cara standar menanganinya adalah addEventListener(jenis, fungsi) yang memungkinkan pemasangan beberapa penangan sekaligus.",
          "Pada event submit, event.preventDefault() mencegah halaman memuat ulang secara bawaan agar data dapat divalidasi atau diproses langsung dengan JavaScript. Sementara event input langsung berjalan pada setiap karakter yang diketik."
        ],
        poinPenting: [
          "Hindari atribut onclick inline; gunakan addEventListener agar HTML dan JS terpisah bersih.",
          "event.preventDefault() wajib dipanggil pada form SPA/validasi klien agar halaman tidak reload.",
          "Event input cocok untuk pencarian real-time dan penghitung jumlah karakter."
        ],
        script: "const kolom = document.querySelector(\"#ketik\");\nkolom.addEventListener(\"input\", (e) => {\n  console.log(\"Panjang karakter:\", e.target.value.length);\n});",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}input{width:100%;padding:8px;border:1.5px solid #7c7265;border-radius:6px;box-sizing:border-box}</style><label for=\"inp\"><strong>Ketik teks (uji event input):</strong></label><input id=\"inp\" type=\"text\" placeholder=\"Mulai mengetik...\"><p id=\"cnt\">Jumlah karakter: 0</p><script>document.getElementById('inp').addEventListener('input',e=>{document.getElementById('cnt').textContent='Jumlah karakter: '+e.target.value.length;});</script>",
        hasil: "Penghitung karakter langsung berubah setiap kali teks diketik."
      },
      {
        id: "b4-7",
        nomor: "4.7",
        judul: "4.7 Fetch API untuk Konsumsi Data",
        ringkasan: "Mengambil data HTTP asinkron dengan fetch, async/await, pemeriksaan response.ok, dan penanganan galat try/catch.",
        penjelasan: [
          "Fetch API mengambil data dari server atau API publik melalui HTTP tanpa memuat ulang halaman. Fungsi fetch() mengembalikan Promise yang paling bersih ditulis memakai async dan await, lalu isi JSON diubah menjadi objek JavaScript dengan await response.json().",
          "Hal penting yang sering terlewat: fetch() tidak otomatis melempar error pada status HTTP 404 atau 500. Oleh karena itu properti response.ok harus selalu diperiksa secara eksplisit di dalam blok try...catch."
        ],
        poinPenting: [
          "Selalu periksa if (!response.ok) throw new Error(...) setelah memanggil await fetch(url).",
          "Bungkus permintaan jaringan dengan try...catch agar galat ditampilkan dengan pesan ramah.",
          "Sertakan status Memuat (loading) selama permintaan berjalan."
        ],
        script: "async function muatPengguna() {\n  try {\n    const res = await fetch(\"https://jsonplaceholder.typicode.com/users?_limit=3\");\n    if (!res.ok) throw new Error(\"HTTP \" + res.status);\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.error(\"Gagal memuat:\", err.message);\n  }\n}",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}button{padding:8px 14px;background:#9a4a07;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer}</style><button id=\"simFetch\" type=\"button\">Simulasi Async/Await</button><p id=\"fStatus\">Klik tombol untuk melihat alur loading -> sukses.</p><script>document.getElementById('simFetch').addEventListener('click',async()=>{const s=document.getElementById('fStatus');s.textContent='Memuat data...';await new Promise(r=>setTimeout(r,600));s.textContent='Berhasil: 3 data diterima (status response.ok = true).';});</script>",
        hasil: "Simulasi alur async/await dari keadaan memuat menuju status berhasil."
      },
      {
        id: "b4-8",
        nomor: "4.8",
        judul: "4.8 Modul dan Import/Export di ES6+",
        ringkasan: "Memecah kode menjadi berkas bermodul dengan named export, default export, dan <script type=\"module\">.",
        penjelasan: [
          "ES Modules memungkinkan proyek besar dipecah ke berkas-berkas kecil yang memiliki cakupan variabel masing-masing. Berkas penyedia membuka fungsi lewat export (named export atau default export) dan berkas pemakai memanggilnya dengan import.",
          "Browser memperlakukan skrip sebagai modul saat tag script diberi atribut type=\"module\". Demi kebijakan keamanan CORS browser, modul ES harus dibuka lewat server lokal seperti XAMPP atau Live Server, bukan langsung melalui protokol file://."
        ],
        poinPenting: [
          "Named export dapat berjumlah banyak (export function hitung() {}); default export hanya satu per berkas.",
          "Skrip dengan type=\"module\" otomatis bersifat defer dan berjalan dalam strict mode.",
          "Harus dijalankan melalui HTTP/localhost (seperti XAMPP), tidak berjalan pada protokol file://."
        ],
        script: "// utils.js\nexport const formatRupiah = n => \"Rp\" + n.toLocaleString(\"id-ID\");\n\n// main.js\nimport { formatRupiah } from \"./utils.js\";\nconsole.log(formatRupiah(25000));",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}code{background:#ede8de;padding:2px 6px;border-radius:4px}</style><p id=\"modOut\"></p><script>const formatRupiah=n=>'Rp'+n.toLocaleString('id-ID');document.getElementById('modOut').innerHTML='Hasil fungsi utilitas <code>formatRupiah(25000)</code>: <strong>'+formatRupiah(25000)+'</strong>';</script>",
        hasil: "Keluaran fungsi utilitas formatRupiah(25000) menjadi Rp25.000."
      },
      {
        id: "b4-9",
        nomor: "4.9",
        judul: "4.9 Studi Kasus: Membuat Form Validasi Dinamis",
        ringkasan: "Validasi real-time untuk nama (>= 3 huruf), format email, dan sandi (>= 8 karakter huruf+angka) yang mengaktifkan tombol Daftar.",
        penjelasan: [
          "Studi kasus penutup BAB IV (folder 03-form-validasi pada makalah) membangun formulir pendaftaran dengan validasi dinamis saat pengguna mengetik. Pesan galat muncul tepat di bawah kolom bermasalah dan tombol Daftar tetap nonaktif (disabled) hingga seluruh aturan terpenuhi.",
          "Aturan validasi meliputi nama minimal 3 karakter, alamat email berformat valid, serta kata sandi minimal 8 karakter yang memadukan huruf dan angka. Saat seluruh kolom valid, warna bingkai berubah hijau dan tombol Daftar aktif."
        ],
        poinPenting: [
          "Keadaan awal: tombol Daftar disabled agar form tidak dapat dikirim dalam kondisi kosong.",
          "Validasi berjalan pada event input sehingga umpan balik langsung terlihat sebelum klik submit.",
          "Pesan teks error wajib mendampingi warna merah agar ramah pengguna buta warna."
        ],
        script: "const sandiValid = /^(?=.*[A-Za-z])(?=.*\\d).{8,}$/.test(sandi);\nconst emailValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\nbtnDaftar.disabled = !(nama.length >= 3 && emailValid && sandiValid);",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}input{width:100%;padding:8px;margin:4px 0 8px;border:1.5px solid #7c7265;border-radius:6px;box-sizing:border-box}button{padding:9px 14px;border:0;border-radius:6px;background:#9a4a07;color:#fff;font-weight:600;cursor:pointer}button:disabled{opacity:.45;cursor:not-allowed}.err{color:#991b1b;font-size:12px;margin:-4px 0 8px}.ok{color:#166534;font-weight:600}</style><label>Nama (min 3 huruf)<input id=\"fn\" type=\"text\"></label><div id=\"en\" class=\"err\"></div><label>Email<input id=\"fe\" type=\"email\"></label><div id=\"ee\" class=\"err\"></div><label>Sandi (min 8 huruf+angka)<input id=\"fp\" type=\"password\"></label><div id=\"ep\" class=\"err\"></div><button id=\"fbtn\" type=\"button\" disabled>Daftar</button><p id=\"fok\" class=\"ok\"></p><script>const fn=document.getElementById('fn'),fe=document.getElementById('fe'),fp=document.getElementById('fp'),fb=document.getElementById('fbtn');function cek(){const v1=fn.value.trim().length>=3;const v2=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(fe.value.trim());const v3=/^(?=.*[A-Za-z])(?=.*\\d).{8,}$/.test(fp.value);document.getElementById('en').textContent=fn.value&&!v1?'Nama minimal 3 karakter':'';document.getElementById('ee').textContent=fe.value&&!v2?'Format email belum valid':'';document.getElementById('ep').textContent=fp.value&&!v3?'Minimal 8 karakter berisi huruf dan angka':'';fb.disabled=!(v1&&v2&&v3);} [fn,fe,fp].forEach(i=>i.addEventListener('input',cek));fb.addEventListener('click',()=>{document.getElementById('fok').textContent='Semua kolom valid! Pendaftaran berhasil.';});</script>",
        hasil: "Form validasi dinamis hidup yang mengaktifkan tombol Daftar otomatis saat 3 aturan terpenuhi."
      }
    ]
  },
  {
    kode: "05",
    bab: "BAB V INTEGRASI HTML5, TAILWIND CSS, DAN JAVASCRIPT",
    ringkasan: "Menggabungkan tiga lapisan untuk navigasi responsif, slider gambar, modal aksesibel, kartu data Fetch API, dan portfolio interaktif.",
    sub: [
      {
        id: "b5-1",
        nomor: "5.1",
        judul: "5.1 Membuat Navigasi Responsif dengan Tailwind dan JS",
        ringkasan: "Menyembunyikan menu desktop di ponsel dengan hidden md:flex, tombol hamburger, dan sinkronisasi aria-expanded.",
        penjelasan: [
          "Navigasi responsif menampilkan menu mendatar pada layar lebar (hidden md:flex) dan tombol hamburger pada ponsel. Menu seluler disembunyikan dengan kelas hidden, lalu JavaScript menukar kelas tersebut saat tombol diklik.",
          "Atribut aria-expanded pada tombol menu diperbarui bersamaan (true/false) sehingga pengguna pembaca layar langsung mengetahui apakah menu sedang terbuka atau tertutup."
        ],
        poinPenting: [
          "HTML menyediakan struktur dan atribut aria-expanded / aria-controls.",
          "Tailwind mengatur visibilitas antar breakpoint lewat hidden dan md:flex.",
          "JavaScript cukup memanggil classList.toggle(\"hidden\") dan memperbarui aria-expanded."
        ],
        script: "btnMenu.addEventListener(\"click\", () => {\n  const terbuka = !menuMobile.classList.toggle(\"hidden\");\n  btnMenu.setAttribute(\"aria-expanded\", String(terbuka));\n});",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}.top{display:flex;justify-content:space-between;align-items:center;background:#0f1a24;color:#f7f4ee;padding:10px 14px;border-radius:6px}.menu{margin-top:8px;padding:10px;border:1px solid #7c7265;border-radius:6px;background:#f7f4ee}.hidden{display:none}button{padding:6px 12px;background:#9a4a07;color:#fff;border:0;border-radius:4px;cursor:pointer;font-weight:600}</style><div class=\"top\"><strong>Kelompok 3</strong><button id=\"mb\" aria-expanded=\"false\">Menu</button></div><div id=\"mm\" class=\"menu hidden\">Dashboard | Materi | Kuis | Kontak</div><script>const mb=document.getElementById('mb'),mm=document.getElementById('mm');mb.addEventListener('click',()=>{const open=!mm.classList.toggle('hidden');mb.setAttribute('aria-expanded',String(open));mb.textContent=open?'Tutup':'Menu';});</script>",
        hasil: "Navbar dengan tombol Menu yang membuka/menutup panel navigasi sambil memperbarui aria-expanded."
      },
      {
        id: "b5-2",
        nomor: "5.2",
        judul: "5.2 Membuat Slider Gambar dengan JavaScript + Tailwind",
        ringkasan: "Track flex horizontal digeser dengan transform: translateX dan operator modulo agar berputar mulus.",
        penjelasan: [
          "Slider menampilkan satu slide pada satu waktu dengan tombol Sebelumnya dan Berikutnya. Seluruh slide diletakkan berjajar dalam satu jalur flex di dalam wadah overflow-hidden, lalu posisi track digeser memakai transform: translateX(-indeks * 100%).",
          "Logika JavaScript menggunakan operator modulo ((indeks + delta + total) % total) sehingga setelah slide terakhir slider kembali ke slide pertama tanpa error indeks."
        ],
        poinPenting: [
          "Gunakan overflow-hidden pada bingkai luar dan transition-transform pada track dalam.",
          "Operator modulo menjaga indeks slide selalu berada pada rentang valid 0 hingga total - 1.",
          "Pada penerapan nyata, setiap slide berisi <img> dengan atribut alt deskriptif."
        ],
        script: "function geser(delta) {\n  indeks = (indeks + delta + totalSlide) % totalSlide;\n  track.style.transform = `translateX(-${indeks * 100}%)`;\n}",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}.vp{overflow:hidden;border-radius:8px;border:1.5px solid #7c7265}.tr{display:flex;transition:transform .25s ease}.sl{min-width:100%;padding:28px 16px;text-align:center;font-weight:700;box-sizing:border-box}.ctr{margin-top:10px;display:flex;gap:8px;justify-content:center}button{padding:8px 14px;background:#0f1a24;color:#f7f4ee;border:0;border-radius:6px;cursor:pointer;font-weight:600}</style><div class=\"vp\"><div id=\"tr\" class=\"tr\"><div class=\"sl\" style=\"background:#ede8de\">Slide 1: HTML5 Semantik</div><div class=\"sl\" style=\"background:#fef7ec\">Slide 2: Tailwind CSS</div><div class=\"sl\" style=\"background:#ecfdf3\">Slide 3: JavaScript ES6+</div></div></div><div class=\"ctr\"><button id=\"p\" type=\"button\">&larr; Sebelumnya</button><button id=\"n\" type=\"button\">Berikutnya &rarr;</button></div><script>let i=0;const tr=document.getElementById('tr');function go(d){i=(i+d+3)%3;tr.style.transform=`translateX(-${i*100}%)`;}document.getElementById('p').onclick=()=>go(-1);document.getElementById('n').onclick=()=>go(1);</script>",
        hasil: "Slider 3 slide interaktif dengan perpindahan halus dan putaran modulo."
      },
      {
        id: "b5-3",
        nomor: "5.3",
        judul: "5.3 Membuat Modal/Popup dengan Tailwind Utility Classes",
        ringkasan: "Dialog overlay penuh (fixed inset-0) dengan role=\"dialog\", aria-modal=\"true\", serta tiga cara penutupan termasuk tombol Escape.",
        penjelasan: [
          "Modal tampil di atas halaman utama dengan lapisan overlay gelap (fixed inset-0) dan kotak dialog di tengah layar. Visibilitas diatur cukup dengan menambah atau melepas kelas hidden.",
          "Modal yang ramah aksesibilitas harus memiliki role=\"dialog\" dan aria-modal=\"true\" serta dapat ditutup melalui tiga cara: tombol tutup/batal, klik area overlay gelap, dan menekan tombol Escape pada keyboard."
        ],
        poinPenting: [
          "Sertakan role=\"dialog\" dan aria-modal=\"true\" pada wadah modal.",
          "Wajib mendukung tiga jalur tutup: tombol tutup, klik overlay luar, dan tombol Escape.",
          "Kembalikan fokus keyboard ke tombol pemicu setelah modal ditutup."
        ],
        script: "document.addEventListener(\"keydown\", (e) => {\n  if (e.key === \"Escape\" && !modal.classList.contains(\"hidden\")) {\n    tutupModal();\n  }\n});",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}button{padding:9px 14px;background:#9a4a07;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer}.ov{position:fixed;inset:0;background:rgba(15,26,36,.6);display:flex;align-items:center;justify-content:center}.ov.hidden{display:none}.box{background:#fffdf9;padding:18px;border-radius:10px;max-width:300px;width:90%;border:2px solid #0f1a24}</style><button id=\"op\" type=\"button\">Buka Modal Konfirmasi</button><div id=\"ov\" class=\"ov hidden\" role=\"dialog\" aria-modal=\"true\"><div class=\"box\"><h3 style=\"margin:0 0 8px\">Konfirmasi Aksi</h3><p style=\"margin:0 0 12px\">Tekan tombol Batal, klik area luar, atau tekan Escape.</p><button id=\"cl\" type=\"button\">Batal</button></div></div><script>const ov=document.getElementById('ov'),op=document.getElementById('op');function tutup(){ov.classList.add('hidden');op.focus();}op.onclick=()=>ov.classList.remove('hidden');document.getElementById('cl').onclick=tutup;ov.onclick=e=>{if(e.target===ov)tutup();};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.classList.contains('hidden'))tutup();});</script>",
        hasil: "Tombol pembuka modal dialog yang mendukung tutup lewat tombol, overlay, dan Escape."
      },
      {
        id: "b5-4",
        nomor: "5.4",
        judul: "5.4 Integrasi Fetch API untuk Menampilkan Data Dinamis",
        ringkasan: "Menangani tiga status UI (memuat, berhasil, gagal) saat merender daftar kartu dari endpoint JSONPlaceholder.",
        penjelasan: [
          "Integrasi Fetch API dengan tampilan kartu memerlukan penanganan tiga keadaan jelas: sedang memuat (\"Memuat...\"), berhasil merender kartu, dan gagal dengan pesan galat yang informatif.",
          "Pada studi contoh makalah, endpoint /posts?_limit=6 JSONPlaceholder dipetakan memakai map() dan template literal menjadi enam kartu berisi nomor post, judul, dan cuplikan 80 karakter isi."
        ],
        poinPenting: [
          "Selalu tampilkan indikator Memuat agar pengguna tahu proses pengambilan data berjalan.",
          "Gunakan map() dan join(\"\") untuk merakit daftar kartu secara efisien sebelum dipasang ke DOM.",
          "Tangani kasus offline atau HTTP error dengan pesan yang menjelaskan langkah ulangi."
        ],
        script: "const res = await fetch(\"https://jsonplaceholder.typicode.com/posts?_limit=6\");\nif (!res.ok) throw new Error(\"Gagal memuat post\");\nconst posts = await res.json();\nwadah.innerHTML = posts.map(p => `<article><h3>#${p.id} ${p.title}</h3></article>`).join(\"\");",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:8px}.c{background:#fffdf9;border:1px solid #7c7265;padding:10px;border-radius:6px;font-size:13px}</style><div id=\"st\">Memuat data...</div><div id=\"wr\" class=\"cards\"></div><script>const contoh=[{id:1,title:'Struktur HTML5',body:'Tag semantik membantu aksesibilitas dan SEO.'},{id:2,title:'Grid Tailwind',body:'Ubah kolom ponsel ke desktop dengan md:grid-cols-3.'},{id:3,title:'Fetch API',body:'Periksa response.ok dan tangani status loading.'}];setTimeout(()=>{document.getElementById('st').textContent='Menampilkan 3 kartu data dinamis:';document.getElementById('wr').innerHTML=contoh.map(p=>`<div class=\"c\"><strong>#${p.id} ${p.title}</strong><p style=\"margin:4px 0 0\">${p.body}</p></div>`).join('');},400);</script>",
        hasil: "Status Memuat yang berubah menjadi 3 kartu data dinamis hasil pemetaan map()."
      },
      {
        id: "b5-5",
        nomor: "5.5",
        judul: "5.5 Studi Kasus: Membuat Website Portfolio Interaktif",
        ringkasan: "Integrasi navbar responsif, filter kategori proyek instan, kartu grid, dan modal detail proyek dari array objek JS.",
        penjelasan: [
          "Studi kasus akhir BAB V (folder 04-portfolio-interaktif) memadukan navbar responsif, bagian hero, penyaringan kategori proyek (Semua, HTML/CSS, JavaScript), kartu proyek responsif, dan modal detail proyek.",
          "Seluruh data proyek disimpan dalam array objek JavaScript sehingga penambahan karya baru cukup menambah satu objek tanpa menyunting markup HTML. Saat kartu diklik, JavaScript membaca ID proyek, mengisi isi modal, lalu membukanya."
        ],
        poinPenting: [
          "Filter kategori menyaring array proyek dengan filter() lalu merender ulang galeri tanpa reload.",
          "Menyimpan data proyek pada array terpusat memudahkan penambahan dan perawatan karya.",
          "Modal detail memanfaatkan ID unik proyek untuk menampilkan deskripsi lengkap di atas halaman."
        ],
        script: "const proyek = [\n  { id: 1, nama: \"KopiKita\", kategori: \"CSS\" },\n  { id: 2, nama: \"Form Validasi\", kategori: \"JavaScript\" }\n];\nconst hasil = kat === \"Semua\" ? proyek : proyek.filter(p => p.kategori === kat);",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.tabs{display:flex;gap:6px;margin-bottom:10px}button{padding:6px 10px;border:1.5px solid #7c7265;background:#fffdf9;border-radius:6px;cursor:pointer;font-weight:600}button.on{background:#0f1a24;color:#f7f4ee;border-color:#0f1a24}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.card{background:#fffdf9;border:1px solid #7c7265;padding:10px;border-radius:6px}</style><div class=\"tabs\"><button class=\"on\" data-k=\"Semua\">Semua</button><button data-k=\"CSS\">CSS</button><button data-k=\"JavaScript\">JavaScript</button></div><div id=\"pg\" class=\"grid\"></div><script>const data=[{nama:'Landing KopiKita',k:'CSS'},{nama:'Profil Personal',k:'CSS'},{nama:'Form Validasi Dinamis',k:'JavaScript'},{nama:'Blog localStorage',k:'JavaScript'}];function draw(kat){document.getElementById('pg').innerHTML=data.filter(x=>kat==='Semua'||x.k===kat).map(x=>`<div class=\"card\"><strong>${x.nama}</strong><br><small>${x.k}</small></div>`).join('');}document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-k]').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.k);});draw('Semua');</script>",
        hasil: "Galeri mini portfolio dengan filter kategori Semua, CSS, dan JavaScript yang bekerja instan."
      }
    ]
  },
  {
    kode: "06",
    bab: "BAB VI BEST PRACTICES DAN TREN MODERN",
    ringkasan: "Organisasi kode, mobile-first dan progressive enhancement, optimasi performa, aksesibilitas WCAG dan SEO, GitHub Pages, serta JAMstack/PWA/framework.",
    sub: [
      {
        id: "b6-1",
        nomor: "6.1",
        judul: "6.1 Struktur Folder dan Organisasi Kode",
        ringkasan: "Penamaan berkas huruf kecil dengan tanda hubung, pemisahan tanggung jawab, dan komentar seperlunya.",
        penjelasan: [
          "Organisasi kode yang konsisten mempermudah kerja kelompok dan pemeliharaan jangka panjang. Gunakan penamaan berkas huruf kecil dengan tanda hubung (misalnya hero-section.js) agar aman pada sistem operasi yang membedakan kapitalisasi huruf.",
          "Satu berkas atau fungsi sebaiknya memiliki tanggung jawab jelas, hindari penulisan CSS/JS inline berlebihan pada proyek besar, beri komentar pada bagian logika non-trivial, dan sertakan dokumentasi penggunaan proyek."
        ],
        poinPenting: [
          "Nama berkas huruf kecil dan konsisten mencegah tautan rusak saat diunggah ke server Linux/GitHub Pages.",
          "Pisahkan tanggung jawab tiap fungsi atau berkas agar konflik tim minimal.",
          "Tulis komentar singkat untuk menjelaskan alasan teknis, bukan mengulang baris kode yang sudah jelas."
        ],
        script: "nama-proyek/\n├── index.html\n├── assets/\n├── src/input.css\n├── dist/output.css\n├── js/main.js\n└── README.md",
        liveHtml: "<style>body{font-family:monospace;padding:14px;background:#0f1a24;color:#f7f4ee;line-height:1.6}</style><pre style=\"margin:0\">nama-proyek/\n├── index.html\n├── style.css\n├── script.js\n└── logo.jpg</pre>",
        hasil: "Visualisasi pohon berkas proyek yang teratur dan mudah dipelihara."
      },
      {
        id: "b6-2",
        nomor: "6.2",
        judul: "6.2 Mobile-First dan Progressive Enhancement",
        ringkasan: "Memulai desain dari layar terkecil dan memastikan fungsi dasar tetap bekerja walau JavaScript gagal dimuat.",
        penjelasan: [
          "Mobile-first mendorong pengembang merancang konten inti pada layar ponsel terlebih dahulu sebelum memperluas tata letak ke tablet dan desktop. Kelas Tailwind tanpa awalan secara alami mendukung pola ini.",
          "Progressive enhancement membangun lapisan fungsi bertahap: HTML menjamin konten dan formulir tetap berjalan, CSS memperjelas hierarki visual, dan JavaScript menambah kenyamanan interaksi. Jika skrip gagal dimuat, fungsi inti tetap dapat digunakan."
        ],
        poinPenting: [
          "Prioritaskan informasi paling penting di layar sempit tanpa menyembunyikan akses utama.",
          "Gunakan tautan <a href> nyata dan validasi HTML5 sebagai fondasi sebelum ditambah JS.",
          "Halaman tetap terbaca dan fungsional meski koneksi lambat menunda pemuatan skrip."
        ],
        script: "<!-- Tautan tetap bekerja walau JS belum aktif -->\n<a href=\"materi.html\" class=\"btn\">Buka Daftar Materi</a>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}.layer{padding:10px 12px;margin-bottom:8px;border-radius:6px;border-left:4px solid #9a4a07;background:#fef7ec}</style><div class=\"layer\"><strong>Lapisan 1 (HTML5):</strong> Konten &amp; navigasi dasar selalu berfungsi.</div><div class=\"layer\"><strong>Lapisan 2 (CSS):</strong> Tata letak mobile-first dan kontras baca.</div><div class=\"layer\"><strong>Lapisan 3 (JS ES6+):</strong> Pencarian, sandbox, dan kuis interaktif.</div>",
        hasil: "Tiga lapisan progressive enhancement tersusun dari dasar hingga interaktif."
      },
      {
        id: "b6-3",
        nomor: "6.3",
        judul: "6.3 Optimasi Performa Frontend (Minify, Lazy Loading)",
        ringkasan: "Teknik mempercepat muat halaman: minify CSS/JS, WebP, loading=\"lazy\", defer skrip, width/height gambar, dan audit Lighthouse.",
        penjelasan: [
          "Kecepatan muat halaman memengaruhi kenyamanan pengguna sekaligus peringkat pencarian. Langkah optimasi praktis meliputi minifikasi CSS/JS, kompresi gambar ke format modern seperti WebP, atribut loading=\"lazy\" untuk gambar di bawah lipatan layar, dan atribut defer pada tag <script>.",
          "Menentukan atribut width dan height pada gambar mencegah pergeseran tata letak (Cumulative Layout Shift). Hasil optimasi dapat diukur langsung melalui tab Lighthouse di Chrome DevTools."
        ],
        poinPenting: [
          "Minify CSS/JS & kompres gambar WebP mengurangi ukuran transfer data secara drastis.",
          "Gunakan loading=\"lazy\" hanya untuk media di bawah layar; gambar hero di atas layar jangan diberi lazy.",
          "Atribut width/height pada <img> dan defer pada <script> menjaga tampilan stabil dan cepat."
        ],
        script: "<img src=\"ilustrasi.webp\" alt=\"Diagram MPA\" width=\"640\" height=\"360\" loading=\"lazy\">\n<script src=\"script.js\" defer></script>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #7c7265;padding:7px;text-align:left}th{background:#ede8de}</style><table><thead><tr><th>Teknik</th><th>Manfaat Utama</th></tr></thead><tbody><tr><td>Minify CSS/JS</td><td>Ukuran unduhan lebih kecil</td></tr><tr><td>loading=&quot;lazy&quot;</td><td>Menunda gambar di luar layar</td></tr><tr><td>script defer</td><td>Tidak menghalangi render HTML</td></tr><tr><td>width &amp; height</td><td>Mencegah layout bergeser (CLS)</td></tr></tbody></table>",
        hasil: "Tabel ringkasan empat teknik optimasi performa frontend dan manfaatnya."
      },
      {
        id: "b6-4",
        nomor: "6.4",
        judul: "6.4 Aksesibilitas dan SEO Dasar",
        ringkasan: "Standar WCAG (kontras >= 4.5:1, alt gambar, navigasi keyboard) serta dasar SEO (title unik, meta description, heading runtut).",
        penjelasan: [
          "Aksesibilitas (pedoman WCAG W3C) menjamin situs dapat digunakan semua orang termasuk pengguna keyboard dan pembaca layar. Praktik wajib meliputi elemen semantik, atribut alt bermakna, label terhubung ke input, rasio kontras teks minimal 4,5:1, serta fokus Tab yang jelas.",
          "SEO dasar berjalan seiring dengan aksesibilitas: setiap halaman memiliki <title> unik, meta description ringkas, satu <h1> dengan urutan heading rapi, atribut lang pada <html>, dan URL yang mudah dipahami."
        ],
        poinPenting: [
          "Kontras teks normal minimal 4,5:1 dan seluruh tombol dapat difokuskan via tombol Tab.",
          "Setiap halaman memiliki satu <h1>, judul <title> unik, dan <html lang=\"id\">.",
          "Semantik HTML yang benar meningkatkan aksesibilitas dan indeks mesin pencari sekaligus."
        ],
        script: "<html lang=\"id\">\n<head>\n  <title>Materi HTML5 - Kelompok 3</title>\n  <meta name=\"description\" content=\"Modul praktis HTML5, Tailwind CSS, dan JavaScript ES6+.\">\n</head>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}ul{padding-left:18px;line-height:1.7}</style><h3 style=\"margin-top:0\">Daftar Periksa WCAG &amp; SEO</h3><ul><li>Semua gambar bermakna memiliki <code>alt</code></li><li>Satu <code>&lt;h1&gt;</code> per halaman tanpa lompatan heading</li><li>Rasio kontras teks minimal 4,5 : 1</li><li>Semua kontrol dapat dijangkau dengan <code>Tab</code></li><li><code>&lt;title&gt;</code> unik dan <code>lang=&quot;id&quot;</code> terisi</li></ul>",
        hasil: "Daftar periksa praktis aksesibilitas WCAG dan SEO dasar."
      },
      {
        id: "b6-5",
        nomor: "6.5",
        judul: "6.5 Penggunaan GitHub Pages untuk Deployment Cepat",
        ringkasan: "Langkah publikasi situs statis gratis lewat GitHub Pages serta pentingnya jalur tautan relatif.",
        penjelasan: [
          "GitHub Pages menayangkan berkas statis (HTML, CSS, dan JavaScript) langsung dari repositori GitHub secara gratis sehingga ideal untuk portfolio maupun tugas kuliah. Langkahnya: buat repositori, inisialisasi Git, push ke cabang main, lalu aktifkan Settings > Pages pada folder root.",
          "Karena GitHub Pages tidak menjalankan PHP atau database server dan memakai jalur username.github.io/nama-repositori, seluruh tautan ke gambar, CSS, dan JS sebaiknya memakai jalur relatif agar tidak putus."
        ],
        poinPenting: [
          "GitHub Pages khusus berkas statis (HTML, CSS, JS); PHP/MySQL dijalankan pada server seperti XAMPP.",
          "Pastikan berkas hasil build CSS ikut terunggah bila memakai Tailwind via NPM.",
          "Gunakan path relatif (misalnya style.css dan logo.jpg) agar tautan aman di subdirektori mana pun."
        ],
        script: "git init\ngit add .\ngit commit -m \"Publikasi portal e-tutorial kelompok 3\"\ngit branch -M main\ngit remote add origin https://github.com/username/proyek-pw1.git\ngit push -u origin main",
        liveHtml: "<style>body{font-family:monospace;padding:12px;background:#0f1a24;color:#f7f4ee;font-size:13px;line-height:1.6}</style><pre style=\"margin:0\">1. git init\n2. git add .\n3. git commit -m \"Rilis awal\"\n4. git push -u origin main\n5. Aktifkan Settings &gt; Pages (branch main / root)</pre>",
        hasil: "Lima langkah ringkas perintah Git untuk deployment ke GitHub Pages."
      },
      {
        id: "b6-6",
        nomor: "6.6",
        judul: "6.6 Tren Web Development: JAMstack, PWA, dan Framework JS Modern",
        ringkasan: "Arsitektur JAMstack, komponen dasar PWA (manifest & service worker), dan karakteristik React, Vue, Svelte, Angular, Next.js.",
        penjelasan: [
          "JAMstack (JavaScript, API, Markup) menyajikan halaman pre-rendered yang cepat dan mengambil data dinamis lewat API. Progressive Web App (PWA) menambahkan web app manifest dan service worker agar situs bisa dipasang ke layar utama ponsel dan tetap bekerja saat luring.",
          "Framework modern seperti React, Vue, Svelte, Angular, Next.js, dan Nuxt semuanya berdiri di atas fondasi HTML5, CSS, dan JavaScript. Menguasai fondasi pada modul ini memudahkan mahasiswa beradaptasi pada teknologi apa pun di masa depan."
        ],
        poinPenting: [
          "PWA bertumpu pada dua berkas inti: manifest.json dan service-worker.js.",
          "React (library komponen ekosistem luas), Vue (kurva belajar landai), Svelte (kompilasi ringan), Angular (framework TypeScript lengkap).",
          "Next.js dan Nuxt menambahkan kemampuan SSR dan routing di atas React/Vue."
        ],
        script: "// manifest.json minimal untuk PWA\n{\n  \"name\": \"e-Tutorial Kelompok 3\",\n  \"short_name\": \"eTutorial\",\n  \"start_url\": \"./index.html\",\n  \"display\": \"standalone\"\n}",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #7c7265;padding:7px;text-align:left}th{background:#ede8de}</style><table><thead><tr><th>Framework</th><th>Karakteristik Utama</th></tr></thead><tbody><tr><td>React</td><td>Library UI berbasis komponen, ekosistem besar</td></tr><tr><td>Vue</td><td>Kurva belajar landai, template mirip HTML</td></tr><tr><td>Svelte</td><td>Kompilasi saat build, keluaran ringan</td></tr><tr><td>Next.js / Nuxt</td><td>Dukungan SSR dan routing penuh</td></tr></tbody></table>",
        hasil: "Tabel ringkas perbandingan karakteristik framework JavaScript modern."
      }
    ]
  },
  {
    kode: "07",
    bab: "BAB VII PROYEK MINI",
    ringkasan: "Tiga proyek mini terapan: Website Profil Personal, Blog Sederhana berbasis localStorage, dan Landing Page Produk TugasKu.",
    sub: [
      {
        id: "b7-1",
        nomor: "7.1",
        judul: "7.1 Proyek 1: Website Profil Personal (HTML5 + Tailwind CSS)",
        ringkasan: "Halaman profil satu halaman statis dengan navbar Flexbox, hero tipografi adaptif, grid keahlian, dan footer gelap.",
        penjelasan: [
          "Proyek mini pertama (05-proyek-mini/profil-personal) menerapkan HTML5 semantik dan Tailwind CSS tanpa JavaScript. Bagian header memakai Flexbox (flex justify-between items-center), bagian perkenalan mengatur kontras tipografi adaptif, daftar keahlian disusun dengan grid responsif (grid-cols-2 md:grid-cols-4), dan ditutup footer gelap.",
          "Proyek ini melatih kepekaan ruang, skala tipografi mobile-first, dan pemisahan landmark semantik sebagai bekal sebelum membangun halaman yang lebih dinamis."
        ],
        poinPenting: [
          "Lapisan dinamis: statis penuh tanpa JavaScript, fokus pada HTML5 semantik dan Tailwind.",
          "Grid keahlian beradaptasi dari 2 kolom di ponsel ke 4 kolom di desktop.",
          "Ideal dipublikasikan langsung ke GitHub Pages dari folder root."
        ],
        script: "<section class=\"grid grid-cols-2 md:grid-cols-4 gap-4\">\n  <div class=\"p-4 bg-white rounded-lg border\">HTML5</div>\n  <div class=\"p-4 bg-white rounded-lg border\">Tailwind CSS</div>\n  <div class=\"p-4 bg-white rounded-lg border\">JavaScript ES6+</div>\n  <div class=\"p-4 bg-white rounded-lg border\">Git &amp; GitHub</div>\n</section>",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}.head{background:#0f1a24;color:#f7f4ee;padding:14px;border-radius:8px;margin-bottom:10px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px}.sk{background:#fffdf9;border:1px solid #7c7265;padding:10px;border-radius:6px;text-align:center;font-weight:600;font-size:13px}</style><div class=\"head\"><strong>Profil Mahasiswa Informatika</strong><br><small style=\"color:#cbd5e1\">Proyek Mini 1: HTML5 + Tailwind CSS</small></div><div class=\"grid\"><div class=\"sk\">HTML5</div><div class=\"sk\">Tailwind</div><div class=\"sk\">JS ES6+</div><div class=\"sk\">Git</div></div>",
        hasil: "Miniatur halaman profil personal dengan header identitas dan 4 kartu keahlian."
      },
      {
        id: "b7-2",
        nomor: "7.2",
        judul: "7.2 Proyek 2: Blog Sederhana dengan JavaScript ES6+",
        ringkasan: "Daftar artikel dinamis dengan pencarian real-time, filter kategori, event delegation, dan bookmark favorit di localStorage.",
        penjelasan: [
          "Proyek mini kedua (05-proyek-mini/blog-sederhana) menyimpan artikel di array objek JavaScript. Pengguna dapat mencari judul secara langsung (toLowerCase + filter), menyaring kategori (Semua, HTML, CSS, JavaScript), dan menandai artikel favorit yang tersimpan permanen di localStorage.",
          "Interaksi tombol favorit menerapkan event delegation pada wadah induk dengan memanfaatkan event.target.closest(), sehingga efisien memori dan tetap aktif setiap kali daftar artikel dirender ulang."
        ],
        poinPenting: [
          "Menggabungkan kondisi pencarian kata kunci dan filter kategori dalam satu fungsi render terpadu.",
          "Destructuring dan template literal menyusun kartu artikel dari array objek dengan ringkas.",
          "Status favorit disimpan via JSON.stringify dan dibaca ulang lewat JSON.parse dari localStorage."
        ],
        script: "wadah.addEventListener(\"click\", (e) => {\n  const btn = e.target.closest(\"[data-fav]\");\n  if (!btn) return;\n  toggleFavorit(Number(btn.dataset.fav));\n});",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#f7f4ee;color:#0f1a24}input{width:100%;padding:8px;margin-bottom:8px;border:1.5px solid #7c7265;border-radius:6px;box-sizing:border-box}.row{display:flex;justify-content:space-between;align-items:center;background:#fffdf9;border:1px solid #7c7265;padding:8px 10px;border-radius:6px;margin-bottom:6px}button{padding:5px 10px;border:1px solid #9a4a07;background:#fef7ec;color:#9a4a07;border-radius:4px;cursor:pointer;font-weight:600}button.fav{background:#9a4a07;color:#fff}</style><input id=\"bs\" type=\"search\" placeholder=\"Cari judul artikel...\"><div id=\"bl\"></div><script>const arts=[{id:1,j:'Dasar Semantic HTML5',k:'HTML'},{id:2,j:'Responsif dengan Tailwind',k:'CSS'},{id:3,j:'Event Delegation ES6+',k:'JS'}];const favs=new Set([2]);function r(){const q=document.getElementById('bs').value.toLowerCase();document.getElementById('bl').innerHTML=arts.filter(a=>a.j.toLowerCase().includes(q)).map(a=>`<div class=\"row\"><div><strong>${a.j}</strong> <small>(${a.k})</small></div><button class=\"${favs.has(a.id)?'fav':''}\" data-id=\"${a.id}\">${favs.has(a.id)?'Favorit':'Simpan'}</button></div>`).join('');}document.getElementById('bl').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const id=Number(b.dataset.id);favs.has(id)?favs.delete(id):favs.add(id);r();};document.getElementById('bs').oninput=r;r();</script>",
        hasil: "Demo blog interaktif dengan pencarian real-time dan tombol Favorit berbasis event delegation."
      },
      {
        id: "b7-3",
        nomor: "7.3",
        judul: "7.3 Proyek 3: Landing Page Produk dengan Tailwind + JS Interaktif",
        ringkasan: "Landing page TugasKu dengan sakelar harga Bulanan/Tahunan (diskon 20%) serta akordeon FAQ interaktif.",
        penjelasan: [
          "Proyek mini ketiga (05-proyek-mini/landing-produk) menampilkan landing page aplikasi pencatat tugas fiktif TugasKu dengan dua komponen interaktif utama: sakelar paket Bulanan/Tahunan yang mengubah tarif Pro dari Rp25.000/bulan menjadi Rp240.000/tahun (diskon 20%), serta akordeon FAQ yang membuka dan menutup jawaban saat diklik.",
          "Proyek ini menjadi puncak integrasi seluruh materi BAB I sampai BAB VI dalam satu aplikasi antarmuka lengkap."
        ],
        poinPenting: [
          "Sakelar harga memperbarui teks nominal paket dan keterangan periode secara dinamis via DOM.",
          "Akordeon FAQ memakai tombol native dengan atribut aria-expanded agar ramah keyboard.",
          "Menggabungkan struktur semantik, desain responsif, dan manipulasi state JavaScript."
        ],
        script: "sakelar.addEventListener(\"change\", () => {\n  hargaPro.textContent = sakelar.checked ? \"Rp240.000 / tahun\" : \"Rp25.000 / bulan\";\n});",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:12px;background:#fffdf9;color:#0f1a24}.box{border:1.5px solid #7c7265;padding:12px;border-radius:8px;margin-bottom:10px;background:#f7f4ee}details{border:1px solid #7c7265;padding:8px 10px;border-radius:6px;margin-top:6px;background:#fffdf9}summary{font-weight:700;cursor:pointer}</style><div class=\"box\"><label style=\"font-weight:700;cursor:pointer\"><input id=\"yr\" type=\"checkbox\"> Paket Tahunan (Hemat 20%)</label><p style=\"margin:8px 0 0\"><strong>TugasKu Pro:</strong> <span id=\"pr\">Rp25.000 / bulan</span></p></div><details><summary>Apakah TugasKu bisa dipakai gratis?</summary><p style=\"margin:6px 0 0\">Ya, paket Dasar gratis untuk pencatatan tugas harian.</p></details><script>document.getElementById('yr').onchange=e=>{document.getElementById('pr').textContent=e.target.checked?'Rp240.000 / tahun':'Rp25.000 / bulan';};</script>",
        hasil: "Sakelar harga TugasKu Pro (Rp25.000/bulan vs Rp240.000/tahun) beserta FAQ akordeon."
      }
    ]
  },
  {
    kode: "08",
    bab: "BAB VIII PENUTUP",
    ringkasan: "Kesimpulan sinergi HTML5, Tailwind CSS, dan JavaScript ES6+ serta saran praktik dan pengembangan lanjutan.",
    sub: [
      {
        id: "b8-1",
        nomor: "8.1",
        judul: "8.1 Kesimpulan",
        ringkasan: "Ringkasan efektivitas kombinasi HTML5, Tailwind CSS, dan JavaScript ES6+ dalam membangun aplikasi web modern.",
        penjelasan: [
          "HTML5, Tailwind CSS, dan JavaScript ES6+ membentuk kombinasi yang efektif untuk mempelajari pengembangan web modern. HTML5 menyediakan struktur semantik yang kuat, Tailwind CSS mempercepat pembuatan antarmuka responsif melalui utility class, dan JavaScript ES6+ menghadirkan interaktivitas dengan sintaks ringkas.",
          "Penerapan pada studi kasus dan tiga proyek mini membuktikan bahwa halaman yang rapi, responsif, aksesibel, dan interaktif dapat dibangun tanpa framework rumit. Dukungan struktur kode tertata, pendekatan mobile-first, optimasi performa, serta Git dan GitHub Pages membuat proyek kelompok lebih siap dipublikasikan."
        ],
        poinPenting: [
          "Tiga teknologi inti (HTML5, Tailwind CSS, JS ES6+) sudah cukup membangun portal dan proyek mini interaktif.",
          "Praktik aksesibilitas, responsivitas, dan performa menjaga kualitas aplikasi di berbagai perangkat.",
          "Kolaborasi kelompok menjadi lebih terukur dengan standar struktur kode dan kontrol versi Git."
        ],
        script: "<section>\n  <h2>Kesimpulan Makalah Kelompok 3</h2>\n  <p>Penguasaan HTML5, Tailwind CSS, dan JavaScript ES6+ menjadi fondasi kuat menuju framework web modern.</p>\n</section>",
        liveHtml: "<style>body{font-family:Georgia,serif;padding:14px;background:#fffdf9;color:#0f1a24}blockquote{margin:0;padding:12px 16px;border-left:4px solid #0f1a24;background:#ede8de}</style><blockquote>HTML5 membangun struktur semantik, Tailwind CSS mempercepat tampilan responsif, dan JavaScript ES6+ menghidupkan interaksi secara bersih dan terukur.</blockquote>",
        hasil: "Kutipan kesimpulan utama makalah Kelompok 3."
      },
      {
        id: "b8-2",
        nomor: "8.2",
        judul: "8.2 Saran",
        ringkasan: "Empat saran praktis bagi pembaca: praktik langsung, rujuk dokumentasi resmi, pelajari framework lanjutan, dan utamakan aksesibilitas sejak awal.",
        penjelasan: [
          "Pemahaman pemrograman web terbentuk melalui praktik langsung, bukan sekadar membaca teori. Pembaca disarankan mengetik ulang, memodifikasi, dan menguji setiap contoh kode melalui Live Code Sandbox maupun editor lokal.",
          "Biasakan membuka dokumentasi resmi seperti MDN Web Docs dan dokumentasi Tailwind CSS untuk memeriksa fitur terbaru. Setelah fondasi kuat, lanjutkan mempelajari React, Vue, atau TypeScript, serta biasakan menerapkan aksesibilitas dan performa sejak awal pengerjaan proyek."
        ],
        poinPenting: [
          "Praktikkan dan modifikasi setiap contoh kode secara langsung.",
          "Rujuk dokumentasi resmi MDN Web Docs dan Tailwind CSS Docs.",
          "Lanjutkan ke React, Vue, dan TypeScript setelah dasar HTML/CSS/JS matang.",
          "Terapkan aksesibilitas dan optimasi performa sejak awal proyek, bukan di akhir."
        ],
        script: "const saran = [\n  \"Praktikkan dan modifikasi setiap kode secara langsung\",\n  \"Biasakan membaca dokumentasi resmi MDN dan Tailwind\",\n  \"Lanjutkan ke React/Vue dan TypeScript\",\n  \"Utamakan aksesibilitas dan performa sejak awal\"\n];",
        liveHtml: "<style>body{font-family:system-ui,sans-serif;padding:14px;background:#fffdf9;color:#0f1a24}label{display:flex;align-items:center;gap:8px;padding:6px 0;cursor:pointer}</style><label><input type=\"checkbox\" checked> Praktik &amp; modifikasi contoh kode langsung</label><label><input type=\"checkbox\" checked> Rujuk MDN Web Docs &amp; Tailwind Docs</label><label><input type=\"checkbox\"> Pelajari React/Vue &amp; TypeScript tahap lanjut</label><label><input type=\"checkbox\"> Terapkan aksesibilitas sejak awal proyek</label>",
        hasil: "Daftar periksa saran pengembangan diri mahasiswa berbasis poin BAB VIII."
      }
    ]
  }
];

const DAFTAR_PUSTAKA = [
  "Duckett, J. (2011). HTML & CSS: Design and build websites. John Wiley & Sons.",
  "ECMA International. (2015). ECMAScript 2015 language specification (ECMA-262, 6th edition). https://262.ecma-international.org/6.0/",
  "Flanagan, D. (2020). JavaScript: The definitive guide (7th ed.). O'Reilly Media.",
  "Git. (n.d.). Git documentation. https://git-scm.com/doc",
  "GitHub. (n.d.). GitHub Pages documentation. https://docs.github.com/en/pages",
  "Haverbeke, M. (2024). Eloquent JavaScript (4th ed.). No Starch Press.",
  "Mozilla Developer Network. (n.d.). MDN Web Docs. https://developer.mozilla.org/",
  "Node.js. (n.d.). Node.js documentation. https://nodejs.org/docs/latest/api/",
  "Tailwind Labs. (n.d.). Tailwind CSS documentation. https://tailwindcss.com/docs",
  "Typicode. (n.d.). JSONPlaceholder: Free fake REST API. https://jsonplaceholder.typicode.com/",
  "W3C. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/",
  "web.dev. (n.d.). Learn performance and accessibility. https://web.dev/",
  "WHATWG. (n.d.). HTML living standard. https://html.spec.whatwg.org/"
];

const DATA_KUIS = [
  {
    id: "q1",
    babIndex: 0,
    pertanyaan: "Dalam ekosistem pengembangan web modern pada BAB I, apa peran utama masing-masing dari HTML5, Tailwind CSS, dan JavaScript ES6+?",
    opsi: [
      "HTML5 untuk struktur, Tailwind CSS untuk presentasi visual, dan JavaScript ES6+ untuk perilaku interaktif",
      "HTML5 untuk database, Tailwind CSS untuk backend server, dan JavaScript hanya untuk font",
      "Ketiganya memiliki fungsi identik untuk menggantikan sistem operasi",
      "Tailwind CSS menggantikan HTML5 sehingga tag semantik tidak lagi diperlukan"
    ],
    jawabanBenar: 0,
    pembahasan: "Sesuai Tabel 1.2 makalah, HTML5 berperan pada lapisan struktur, Tailwind CSS pada lapisan presentasi dengan utility class, dan JavaScript ES6+ pada lapisan perilaku."
  },
  {
    id: "q2",
    babIndex: 0,
    pertanyaan: "Manakah ekstensi Visual Studio Code dan alat browser yang direkomendasikan pada Subbab 1.3 untuk mempercepat pengembangan web?",
    opsi: [
      "Microsoft Paint dan Notepad",
      "Live Server, Prettier, Tailwind CSS IntelliSense, serta Browser DevTools (F12)",
      "Hanya compiler bahasa C++ tanpa browser",
      "Plugin Flash Player untuk memutar halaman HTML5"
    ],
    jawabanBenar: 1,
    pembahasan: "Subbab 1.3 merekomendasikan Live Server, Prettier, Tailwind CSS IntelliSense di VS Code serta panel Elements, Console, dan Network di DevTools (F12)."
  },
  {
    id: "q3",
    babIndex: 1,
    pertanyaan: "Mengapa tag <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> wajib ada pada dokumen HTML5?",
    opsi: [
      "Untuk mengubah warna latar belakang menjadi gelap secara otomatis",
      "Agar browser perangkat seluler menyesuaikan skala tampilan dengan lebar layar sehingga desain responsif bekerja",
      "Untuk menggantikan fungsi elemen <footer> pada halaman",
      "Agar halaman dapat berjalan tanpa deklarasi <!DOCTYPE html>"
    ],
    jawabanBenar: 1,
    pembahasan: "Tanpa meta viewport, browser ponsel merender halaman dalam skala desktop lebar sehingga kelas responsif dan media query tidak bekerja semestinya."
  },
  {
    id: "q4",
    babIndex: 1,
    pertanyaan: "Apa perbedaan utama tag <strong> dan <em> dibandingkan tag <b> dan <i> dalam HTML5?",
    opsi: [
      "strong dan em membawa makna semantik (penting/penekanan), sedangkan b dan i hanya mengubah tampilan visual",
      "strong dan em hanya bekerja pada browser desktop",
      "b dan i otomatis memvalidasi formulir email",
      "Tidak ada perbedaan fungsi sama sekali"
    ],
    jawabanBenar: 0,
    pembahasan: "Tag semantik <strong> dan <em> membantu pembaca layar dan mesin pencari mengenali tingkat kepentingan teks, bukan sekadar gaya tebal atau miring."
  },
  {
    id: "q5",
    babIndex: 2,
    pertanyaan: "Bagaimana prinsip desain responsif mobile-first bekerja pada breakpoints Tailwind CSS?",
    opsi: [
      "Kelas tanpa awalan berlaku untuk ponsel, lalu awalan sm:, md:, lg:, xl:, 2xl: diterapkan mulai lebar minimum tersebut ke atas",
      "Kelas tanpa awalan hanya berlaku untuk monitor 4K",
      "Pengembang harus menulis file CSS terpisah untuk setiap merek ponsel",
      "Breakpoint md: berlaku untuk layar maksimal 320 px ke bawah"
    ],
    jawabanBenar: 0,
    pembahasan: "Tailwind menerapkan pendekatan mobile-first: gaya dasar berlaku untuk layar kecil dan awalan seperti md: (768px) atau lg: (1024px) menimpanya pada layar lebih lebar."
  },
  {
    id: "q6",
    babIndex: 2,
    pertanyaan: "Bagaimana cara melakukan kustomisasi tema warna atau font merek pada Tailwind CSS versi 4 (v4)?",
    opsi: [
      "Menulis direktif @import \"tailwindcss\"; dan blok @theme langsung di dalam berkas CSS proyek",
      "Mengubah kode sumber inti browser Google Chrome",
      "Menghapus seluruh atribut class dari berkas HTML",
      "Hanya bisa dilakukan menggunakan file PHP di server"
    ],
    jawabanBenar: 0,
    pembahasan: "Pada Tailwind v4, konfigurasi dan token tema didefinisikan langsung di berkas CSS menggunakan @import \"tailwindcss\"; dan direktif @theme."
  },
  {
    id: "q7",
    babIndex: 3,
    pertanyaan: "Pernyataan manakah yang benar mengenai deklarasi const pada JavaScript ES6+?",
    opsi: [
      "const mengunci referensi variabel agar tidak di-assign ulang, namun elemen array atau properti objek di dalamnya masih dapat diubah",
      "const memiliki function scope sama seperti var",
      "Variabel const tidak dapat menyimpan array ataupun objek",
      "const membuat seluruh properti objek menjadi beku permanen"
    ],
    jawabanBenar: 0,
    pembahasan: "Subbab 4.2 menjelaskan bahwa const menjaga referensi tetap tidak berubah, sementara isi array (seperti push) atau properti objek tetap bisa dimodifikasi."
  },
  {
    id: "q8",
    babIndex: 3,
    pertanyaan: "Apa hal penting yang harus diperiksa secara eksplisit saat mengambil data dengan Fetch API dan async/await?",
    opsi: [
      "Memeriksa properti response.ok di dalam blok try...catch karena fetch() tidak otomatis melempar error untuk status HTTP 404 atau 500",
      "Menghapus blok try...catch agar kode lebih pendek",
      "Mengubah protokol menjadi file:// agar API publik lebih cepat",
      "Menampilkan seluruh data mentah pengguna lewat innerHTML tanpa sanitasi"
    ],
    jawabanBenar: 0,
    pembahasan: "fetch() hanya menolak Promise saat gagal jaringan, sehingga response.ok wajib diperiksa agar status HTTP 404 atau 500 tertangani dengan baik."
  },
  {
    id: "q9",
    babIndex: 4,
    pertanyaan: "Apa saja tiga cara penutupan yang wajib didukung oleh komponen Modal/Popup yang ramah aksesibilitas pada BAB V?",
    opsi: [
      "Memuat ulang halaman, menutup tab browser, dan mematikan Wi-Fi",
      "Tombol tutup/batal, klik area overlay di luar kotak dialog, dan menekan tombol Escape pada keyboard",
      "Hanya klik ganda pada logo situs",
      "Menggulir halaman sampai bagian paling bawah"
    ],
    jawabanBenar: 1,
    pembahasan: "Subbab 5.3 menekankan modal yang baik memiliki role=\"dialog\", aria-modal=\"true\", serta bisa ditutup via tombol tutup, klik overlay, dan tombol Escape."
  },
  {
    id: "q10",
    babIndex: 4,
    pertanyaan: "Mengapa logika slider gambar pada Subbab 5.2 memanfaatkan operator modulo (%) saat menghitung indeks slide aktif?",
    opsi: [
      "Agar slider otomatis kembali ke slide pertama setelah slide terakhir tanpa galat indeks",
      "Untuk memperkecil ukuran berkas gambar menjadi format WebP",
      "Untuk mematikan transisi CSS saat tombol diklik",
      "Agar slider hanya menampilkan satu warna latar saja"
    ],
    jawabanBenar: 0,
    pembahasan: "Rumus (indeks + delta + total) % total memastikan indeks selalu berputar mulus dari slide terakhir kembali ke indeks 0 dan sebaliknya."
  },
  {
    id: "q11",
    babIndex: 5,
    pertanyaan: "Apa manfaat memberikan atribut width dan height pada elemen <img> serta atribut defer pada tag <script>?",
    opsi: [
      "width/height mencegah tata letak bergeser saat gambar dimuat, dan defer mencegah skrip menghalangi render awal halaman",
      "Keduanya berfungsi menonaktifkan fitur zoom pada perangkat mobile",
      "Atribut defer mengubah berkas JavaScript menjadi berkas CSS",
      "width/height otomatis menerjemahkan teks halaman ke bahasa Inggris"
    ],
    jawabanBenar: 0,
    pembahasan: "Sesuai Tabel 6.1, menentukan dimensi gambar mencegah pergeseran tata letak (CLS) dan atribut defer memastikan pemuatan skrip tidak memblokir parsing HTML."
  },
  {
    id: "q12",
    babIndex: 5,
    pertanyaan: "Apa batasan utama saat menayangkan proyek menggunakan layanan GitHub Pages pada Subbab 6.5?",
    opsi: [
      "GitHub Pages hanya menayangkan berkas statis (HTML, CSS, JS) dan tidak menjalankan kode sisi server seperti PHP atau basis data",
      "GitHub Pages tidak mendukung berkas JavaScript ES6+",
      "Semua gambar harus diubah menjadi berkas teks .txt",
      "Proyek hanya bisa diakses dari komputer yang sama"
    ],
    jawabanBenar: 0,
    pembahasan: "GitHub Pages khusus untuk hosting statis; jika membutuhkan PHP dan MySQL maka proyek dijalankan pada server seperti XAMPP."
  },
  {
    id: "q13",
    babIndex: 6,
    pertanyaan: "Teknik apa yang digunakan pada Proyek 2 (Blog Sederhana) untuk menangani klik tombol favorit pada banyak kartu artikel secara efisien?",
    opsi: [
      "Event delegation pada elemen induk menggunakan event.target.closest() dan penyimpanan ID ke localStorage",
      "Membuat berkas HTML baru setiap kali pengguna mengklik tombol favorit",
      "Menulis skrip PHP terpisah untuk setiap kartu artikel",
      "Memuat ulang seluruh halaman browser di setiap ketikan pencarian"
    ],
    jawabanBenar: 0,
    pembahasan: "Event delegation memasang satu listener di kontainer induk sehingga hemat memori dan tetap bekerja walau kartu dirender ulang setelah filter/pencarian."
  },
  {
    id: "q14",
    babIndex: 6,
    pertanyaan: "Dua komponen interaktif utama apa yang diterapkan pada Proyek 3 (Landing Page TugasKu) di Subbab 7.3?",
    opsi: [
      "Sakelar harga paket Bulanan/Tahunan (diskon 20%) dan bagian FAQ berbentuk akordeon",
      "Pemutar musik MP3 otomatis dan editor gambar 3D",
      "Terminal Linux tertanam dan server email SMTP",
      "Halaman login biometrik sidik jari"
    ],
    jawabanBenar: 0,
    pembahasan: "Proyek 3 TugasKu mendemonstrasikan perubahan tarif Pro dari Rp25.000/bulan ke Rp240.000/tahun lewat sakelar serta buka-tutup jawaban FAQ akordeon."
  },
  {
    id: "q15",
    babIndex: 7,
    pertanyaan: "Menurut kesimpulan BAB VIII makalah, mengapa penguasaan fondasi HTML5, Tailwind CSS, dan JavaScript ES6+ penting bagi mahasiswa?",
    opsi: [
      "Karena ketiganya adalah fondasi utama yang dipakai hampir seluruh framework modern sehingga memudahkan adaptasi jangka panjang",
      "Karena framework modern seperti React dan Vue tidak lagi memakai HTML dan CSS",
      "Agar mahasiswa tidak perlu lagi melakukan pengujian di DevTools",
      "Karena JavaScript ES6+ hanya berjalan di sistem operasi tertentu"
    ],
    jawabanBenar: 0,
    pembahasan: "BAB VI dan BAB VIII menekankan bahwa React, Vue, Svelte, dan Next.js dibangun di atas HTML, CSS, dan JavaScript sehingga fondasi kuat menjadi investasi jangka panjang."
  },
  {
    id: "q16",
    babIndex: 7,
    pertanyaan: "Manakah yang termasuk saran utama pada Subbab 8.2 untuk pembaca modul ini?",
    opsi: [
      "Cukup menghafal teori tanpa mencoba menjalankan kode di browser",
      "Mempraktikkan kode secara langsung, merujuk dokumentasi MDN/Tailwind, dan menerapkan aksesibilitas serta performa sejak awal",
      "Menunda penerapan aksesibilitas hingga proyek selesai sepenuhnya",
      "Menghindari penggunaan kontrol versi Git saat bekerja berkelompok"
    ],
    jawabanBenar: 1,
    pembahasan: "Subbab 8.2 menyarankan praktik langsung dan modifikasi kode, membiasakan membaca MDN & Tailwind Docs, mempelajari framework lanjutan, serta menerapkan aksesibilitas dan performa sejak awal."
  }
];

const DEMO_PRESENTASI_KELOMPOK = {
  // Ganti youtubeUrl atau youtubeId ini dengan link YouTube video demo presentasi Kelompok 3
  youtubeUrl: "https://www.youtube.com/watch?v=UB1O30fR-EE",
  youtubeId: "UB1O30fR-EE",
  judul: "Demo & Presentasi Website e-Tutorial Web Programming (Kelompok 3)",
  statusLabel: "Tautan Sementara (Placeholder)",
  deskripsi: "Video presentasi Kelompok 3 dalam mendemonstrasikan fitur portal e-Tutorial Pemrograman Web 1: Dashboard, Profile Kelompok, Materi 44 Subbab & Live Code Sandbox, Kuis Evaluasi, Video Tutorial, serta Download Makalah."
};

const DATA_VIDEO = [
  {
    id: "vid-html",
    youtubeId: "UB1O30fR-EE",
    kategori: "HTML",
    judul: "HTML Crash Course For Absolute Beginners",
    kanal: "Traversy Media",
    keterkaitanBab: "Mendukung BAB I & BAB II (Fondasi HTML5 dan Semantic HTML)",
    deskripsi: "Membahas struktur dokumen HTML5, elemen teks, tautan, daftar, gambar, formulir modern, dan landmark semantik."
  },
  {
    id: "vid-tailwind",
    youtubeId: "UBOj6rqRUME",
    kategori: "Tailwind CSS",
    judul: "Tailwind CSS Crash Course",
    kanal: "Traversy Media",
    keterkaitanBab: "Mendukung BAB III & BAB V (Utility-First, Breakpoints, dan Komponen)",
    deskripsi: "Mengulas penerapan utility class Tailwind CSS, pengaturan tipografi, spasi, warna, responsivitas mobile-first, hingga komponen antarmuka."
  },
  {
    id: "vid-css",
    youtubeId: "yfoY53QXEnI",
    kategori: "CSS",
    judul: "CSS Crash Course For Absolute Beginners",
    kanal: "Traversy Media",
    keterkaitanBab: "Mendukung BAB I & BAB III (Dasar CSS Box Model & Styling)",
    deskripsi: "Fondasi selektor CSS, Box Model, pewarnaan, tipografi, dan pemosisian sebagai dasar memahami kelas utilitas Tailwind."
  },
  {
    id: "vid-grid",
    youtubeId: "0xMQfnTU6oo",
    kategori: "CSS",
    judul: "CSS Grid Crash Course",
    kanal: "Traversy Media",
    keterkaitanBab: "Mendukung BAB III & BAB VII (Sistem Layout Grid Responsif)",
    deskripsi: "Penjelasan tata letak dua dimensi CSS Grid untuk menyusun kartu keunggulan, galeri portfolio, dan daftar keahlian."
  },
  {
    id: "vid-js",
    youtubeId: "hdI2bqOjy3c",
    kategori: "JavaScript",
    judul: "JavaScript Crash Course For Beginners",
    kanal: "Traversy Media",
    keterkaitanBab: "Mendukung BAB IV, BAB V, & BAB VII (ES6+, DOM, Event, dan Proyek Mini)",
    deskripsi: "Membahas let/const, arrow function, array methods, manipulasi DOM querySelector, event handling, dan validasi formulir."
  }
];

const REFERENSI_PLAYLIST_ID = [
  {
    judul: "Playlist HTML Dasar (Bahasa Indonesia)",
    kanal: "Web Programming UNPAS",
    url: "https://www.youtube.com/playlist?list=PLFIM0718LjIVuONHysfOK0ZtiqUWvrx4F"
  },
  {
    judul: "Playlist CSS Dasar (Bahasa Indonesia)",
    kanal: "Web Programming UNPAS",
    url: "https://www.youtube.com/playlist?list=PLFIM0718LjIUBrbm6Gdh6k7ZUvPIAZm7p"
  }
];
