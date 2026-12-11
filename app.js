(function () {
  "use strict";

  /* ---------- Utilitas tanggal (WIB) ---------- */
  var DAY = 86400000;
  function d(s) { return new Date(s + "T00:00:00+07:00"); }
  function endOf(s) { return new Date(s + "T23:59:59+07:00"); }
  function fmt(s) {
    return d(s).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
  }
  function range(a, b) {
    if (a === b) return fmt(a);
    return fmt(a) + " – " + fmt(b);
  }

  /* ---------- Hitung mundur penutupan pendaftaran ---------- */
  var CLOSE = endOf("2026-12-21");
  function tick() {
    var left = CLOSE - new Date();
    var num = document.getElementById("cd-days");
    var txt = document.getElementById("cd-text");
    if (!num) return;
    if (left <= 0) {
      num.textContent = "Selesai";
      txt.textContent = "pendaftaran sudah ditutup; lanjut pantau pengumuman hasil administrasi";
      return;
    }
    var days = Math.floor(left / DAY);
    if (days >= 1) {
      num.textContent = days;
      txt.textContent = "hari menuju penutupan pendaftaran";
    } else {
      var h = Math.floor(left / 3600000);
      num.textContent = h;
      txt.textContent = "jam menuju penutupan pendaftaran";
    }
  }
  tick();
  setInterval(tick, 60000);

  /* ---------- Jadwal ---------- */
  var SCHEDULE = [
    ["Pengumuman seleksi", "2026-11-25", "2026-12-09"],
    ["Pendaftaran seleksi", "2026-11-27", "2026-12-21", true],
    ["Seleksi administrasi", "2026-11-27", "2027-01-04"],
    ["Pengumuman hasil seleksi administrasi", "2027-01-05", "2027-01-08", true],
    ["Masa sanggah", "2027-01-09", "2027-01-11"],
    ["Jawab sanggah", "2027-01-09", "2027-01-13"],
    ["Pengumuman pasca masa sanggah", "2027-01-14", "2027-01-16"],
    ["Pemetaan lokasi SKD CPNS", "2027-01-17", "2027-01-22"],
    ["Penjadwalan SKD CPNS", "2027-01-23", "2027-01-26"],
    ["Pengumuman daftar peserta, waktu, dan tempat SKD", "2027-01-27", "2027-02-01"],
    ["Pelaksanaan SKD CPNS", "2027-02-02", "2027-02-21", true],
    ["Pengolahan nilai SKD CPNS", "2027-02-17", "2027-02-28"],
    ["Pengumuman hasil SKD CPNS", "2027-03-01", "2027-03-07", true],
    ["Pemetaan titik lokasi SKB dengan CAT", "2027-03-16", "2027-03-17"],
    ["Pemilihan titik lokasi SKB dengan CAT oleh peserta", "2027-03-18", "2027-03-20"],
    ["Penjadwalan SKB dengan CAT", "2027-03-21", "2027-03-23"],
    ["Pengumuman daftar peserta, waktu, dan tempat SKB dengan CAT", "2027-03-24", "2027-03-29"],
    ["Pelaksanaan SKB CPNS", "2027-03-30", "2027-04-06", true],
    ["Pelaksanaan SKB CPNS non CAT", "2027-04-03", "2027-04-12"],
    ["Integrasi nilai SKD dan SKB CPNS", "2027-04-13", "2027-04-17"],
    ["Pengumuman hasil CPNS", "2027-04-15", "2027-04-20", true],
    ["Masa sanggah", "2027-04-21", "2027-04-23"],
    ["Jawab sanggah", "2027-04-21", "2027-04-24"],
    ["Pengolahan seleksi hasil sanggah", "2027-04-25", "2027-04-28"],
    ["Pengumuman pasca sanggah", "2027-04-29", "2027-05-02"],
    ["Pengisian DRH NIP CPNS", "2027-05-03", "2027-05-17"],
    ["Usul penetapan NIP CPNS", "2027-05-08", "2027-05-22"]
  ];

  function renderTimeline() {
    var ol = document.getElementById("timeline");
    if (!ol) return;
    var now = new Date();
    var nextMarked = false;
    ol.innerHTML = "";
    SCHEDULE.forEach(function (e) {
      var li = document.createElement("li");
      var start = d(e[1]), end = endOf(e[2]);
      var tag = "";
      if (now > end) { li.className = "done"; }
      else if (now >= start) { li.className = "now"; tag = "Sedang berlangsung"; }
      else if (!nextMarked) { li.className = "next"; tag = "Berikutnya"; nextMarked = true; }
      if (e[3]) li.className += " key";
      li.innerHTML =
        '<div class="row"><span><b></b>' + (tag ? '<span class="tag">' + tag + "</span>" : "") +
        '</span><span class="when">' + range(e[1], e[2]) + "</span></div>";
      li.querySelector("b").textContent = e[0];
      ol.appendChild(li);
    });
  }
  renderTimeline();

  /* ---------- Pusat tautan latihan ---------- */
  var CATS = ["Semua", "Portal Resmi", "TWK", "TIU", "TKP", "SKB Kehutanan", "Tryout", "Materi & Regulasi"];
  var links = (window.LINKS || []).slice();
  var active = "Semua";
  var chips = document.getElementById("chips");
  var list = document.getElementById("links");
  var empty = document.getElementById("empty");
  var q = document.getElementById("q");

  function renderChips() {
    chips.innerHTML = "";
    CATS.forEach(function (c) {
      var n = c === "Semua" ? links.length : links.filter(function (l) { return l.category === c; }).length;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(c === active));
      b.textContent = c + " (" + n + ")";
      b.addEventListener("click", function () { active = c; renderChips(); renderLinks(); });
      chips.appendChild(b);
    });
  }

  function renderLinks() {
    var term = (q.value || "").toLowerCase().trim();
    var shown = links.filter(function (l) {
      var okCat = active === "Semua" || l.category === active;
      var hay = ((l.title || "") + " " + (l.note || "")).toLowerCase();
      return okCat && (!term || hay.indexOf(term) !== -1);
    });
    list.innerHTML = "";
    shown.forEach(function (l) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "t"; a.href = l.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = l.title;
      var meta = document.createElement("div");
      meta.className = "meta";
      var cat = document.createElement("span");
      cat.className = "cat"; cat.textContent = l.category || "Lainnya";
      meta.appendChild(cat);
      if (l.date) { var s = document.createElement("span"); s.textContent = l.date; meta.appendChild(s); }
      li.appendChild(a); li.appendChild(meta);
      if (l.note) { var p = document.createElement("p"); p.className = "muted small"; p.style.margin = "0"; p.textContent = l.note; li.appendChild(p); }
      list.appendChild(li);
    });
    empty.hidden = shown.length > 0;
  }
  q.addEventListener("input", renderLinks);
  renderChips(); renderLinks();

  /* pembuat entri */
  var sel = document.getElementById("f-cat");
  CATS.slice(1).forEach(function (c) { var o = document.createElement("option"); o.textContent = c; sel.appendChild(o); });
  document.getElementById("f-make").addEventListener("click", function () {
    var t = document.getElementById("f-title"), u = document.getElementById("f-url");
    if (!t.value.trim() || !u.checkValidity() || !u.value) { (t.value.trim() ? u : t).reportValidity(); return; }
    var obj = {
      title: t.value.trim(), url: u.value.trim(), category: sel.value,
      note: document.getElementById("f-note").value.trim(),
      date: new Date().toISOString().slice(0, 10)
    };
    var out = document.getElementById("f-out");
    out.textContent = "  " + JSON.stringify(obj) + ",";
    out.hidden = false;
  });

  /* ---------- Daftar periksa berkas ---------- */
  var ITEMS = [
    ["E-mail dan nomor HP aktif", "Dipakai selama seluruh proses seleksi."],
    ["Akun SSCASN sudah dibuat", "sscasn.bkn.go.id"],
    ["Cek usia 18–35 tahun saat melamar", ""],
    ["Cek IPK minimal 3,00 (S-1/D-III)", "Atau rata-rata nilai ijazah 7,00 untuk SMK/SLTA."],
    ["Ijazah dan tanggal kelulusan terbaca jelas", "Prodi/perguruan tinggi terakreditasi saat lulus."],
    ["Scan berwarna transkrip nilai", "Wajib terbaca jelas."],
    ["Pas foto terbaru berpakaian formal/kemeja", ""],
    ["Surat Lamaran dan Pernyataan dari SSCASN", "Ditandatangani, berwarna, dan dibubuhi meterai Rp10.000 (tempel atau e-meterai)."],
    ["Sertifikat kompetensi / pelatihan / magang kehutanan", "Opsional, tambah 10% nilai maksimal SKB. Penerbit: BNSP, LSP, Kemenhut, dinas kehutanan daerah, mitra Kemenhut."],
    ["Pilih satu formasi: PEH Ahli Pertama atau Penyuluh Kehutanan Ahli Pertama", "Hanya satu instansi dan satu jabatan."],
    ["Periksa ulang seluruh data dan unggahan", "Setelah selesai, data tidak bisa diubah."],
    ["Cetak Kartu Pendaftaran", "Bukti telah menyelesaikan pendaftaran."]
  ];
  var KEY = "cpns-kemenhut-2026-berkas";
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
  var ul = document.getElementById("check");
  function progress() {
    var boxes = ul.querySelectorAll("input"), n = 0;
    boxes.forEach(function (b) { if (b.checked) n++; });
    document.getElementById("bar").style.width = (n / boxes.length * 100) + "%";
    document.getElementById("pct").textContent = n + " dari " + boxes.length + " siap";
  }
  ITEMS.forEach(function (it, i) {
    var li = document.createElement("li");
    var lab = document.createElement("label");
    var cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = !!saved[i];
    cb.addEventListener("change", function () {
      saved[i] = cb.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* abaikan */ }
      progress();
    });
    var span = document.createElement("span");
    var b = document.createElement("b"); b.textContent = it[0];
    span.appendChild(b);
    if (it[1]) { var s = document.createElement("small"); s.textContent = it[1]; span.appendChild(s); }
    lab.appendChild(cb); lab.appendChild(span); li.appendChild(lab); ul.appendChild(li);
  });
  progress();
})();
