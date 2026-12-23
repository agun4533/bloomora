// Pilihan bahasa (Indonesia / English)
const LANG = (() => { try { return localStorage.getItem("bloomora_lang") || "id"; } catch { return "id"; } })();
const RAW = `YOUR LITTLE SPACE=RUANG KECILMU|WELCOME TO YOUR SPACE=SELAMAT DATANG|A little space to bloom.=Ruang kecil untuk bertumbuh.|Create your little space.=Buat ruang kecilmu.|Sign in to organize your school life and money.=Masuk untuk mengatur sekolah dan keuanganmu.|Sign in to organize your school life and money on this device.=Masuk untuk mengatur sekolah dan keuanganmu.|Create a local account on this device.=Buat akun lokal di perangkat ini.|Let's set up your personal space. Create an account to get started.=Buat akun untuk mulai.|Display name=Nama tampilan|Your name=Nama kamu|Email address=Alamat email|Password=Kata sandi|At least 6 characters=Minimal 6 karakter|Sign in=Masuk|Create account=Buat akun|Create an account=Buat akun|New to Bloomora?=Baru di Bloomora?|Already have an account?=Sudah punya akun?|First time here? Create your Bloomora account.=Baru pertama kali? Buat akun Bloomora.|Create your account first to start using Bloomora.=Buat akun dulu untuk mulai memakai Bloomora.|Your data stays in this browser on this device.=Data tersimpan di browser perangkat ini.|Account not found on this device. Create an account first.=Akun tidak ditemukan. Buat akun dulu.|Incorrect password.=Kata sandi salah.|This email already has a local account.=Email ini sudah punya akun.
|YOUR SPACE=RUANGMU|STUDENTHUB=PELAJAR|MONEYTRACK=KEUANGAN|PERSONAL=PRIBADI|PERSONAL SPACE=RUANG PRIBADI|YOUR PERSONAL SPACE=RUANG PRIBADIMU|YOUR PERSONAL DASHBOARD=DASBOR PRIBADIMU|YOUR MONEY=UANGMU|Overview=Ringkasan|Subjects=Mata pelajaran|Schedule=Jadwal|Assignments=Tugas|My Grades=Nilai saya|Finance overview=Ringkasan keuangan|Transactions=Transaksi|Savings goals=Target tabungan|My Notes=Catatan saya|Settings=Pengaturan|Little steps matter.=Langkah kecil berarti.|You are growing at your own pace.=Kamu bertumbuh sesuai ritmemu.|Sign out=Keluar
|A FRESH START, EVERY DAY=AWAL BARU SETIAP HARI|Make today a little more lovely. One step at a time.=Buat hari ini lebih indah, selangkah demi selangkah.|Pending assignments=Tugas belum selesai|Completed tasks=Tugas selesai|Current balance=Saldo saat ini|Keep your learning blooming=Terus semangat belajar|Little wins count=Kemenangan kecil berarti|Based on your transactions=Dari transaksimu|Upcoming assignments=Tugas mendatang|See all=Lihat semua|No assignments yet.=Belum ada tugas.|No upcoming assignments. Enjoy the breathing room=Tidak ada tugas. Nikmati waktu santaimu|Money snapshot=Ringkasan uang|Details=Rincian|Total income=Total pemasukan|Total expenses=Total pengeluaran|A little planning today can make tomorrow feel lighter.=Sedikit rencana hari ini meringankan esok.|Quick actions=Aksi cepat|Add assignment=Tambah tugas|Add transaction=Tambah transaksi|Savings goal=Target tabungan|Write a note=Tulis catatan
|My subjects=Mata pelajaran saya|Keep your school subjects organized.=Atur mata pelajaranmu.|Subject name=Nama mapel|Teacher (optional)=Guru (opsional)|Add subject=Tambah mapel|No subjects added yet.=Belum ada mapel.|No teacher added=Belum ada nama guru|Remove=Hapus|Delete=Hapus|Class schedule=Jadwal pelajaran|Build your weekly school routine.=Susun jadwal mingguanmu.|Choose day=Pilih hari|Monday=Senin|Tuesday=Selasa|Wednesday=Rabu|Thursday=Kamis|Friday=Jumat|Saturday=Sabtu|Subject=Mapel|Add schedule=Tambah jadwal|No schedule added yet.=Belum ada jadwal.|Track homework, projects, and deadlines.=Pantau PR, proyek, dan tenggat.|Assignment title=Judul tugas|To do=Belum selesai|Completed=Selesai|Done=Selesai|My grades=Nilai saya|Record your results and follow your progress.=Catat nilai dan lihat perkembanganmu.|Average=Rata-rata|Assessment=Jenis penilaian|Score (0–100)=Nilai (0–100)|Save grade=Simpan nilai|No grades recorded yet.=Belum ada nilai.
|Income minus expenses=Pemasukan dikurangi pengeluaran|Money received=Uang masuk|Money spent=Uang keluar|Add a transaction=Tambah transaksi|Record money coming in or going out.=Catat uang masuk dan keluar.|Income=Pemasukan|Expense=Pengeluaran|Amount (Rp)=Nominal (Rp)|Category, e.g. Allowance=Kategori, mis. Uang saku|Description (optional)=Keterangan (opsional)|Save transaction=Simpan transaksi|Recent transactions=Transaksi terbaru|View all=Lihat semua|No transactions yet.=Belum ada transaksi.|Transaction history=Riwayat transaksi|Your income and expenses in one place.=Pemasukan dan pengeluaran di satu tempat.|Small savings can grow into something meaningful.=Sedikit demi sedikit jadi bukit.|Goal, e.g. New headphones=Target, mis. Headset baru|Target amount (Rp)=Jumlah target (Rp)|Already saved (Rp)=Sudah terkumpul (Rp)|Create goal=Buat target|No savings goals yet.=Belum ada target.|Add saving=Tambah tabungan
|My notes=Catatan saya|Save reminders and little thoughts.=Simpan pengingat dan pikiran kecil.|Note title=Judul catatan|Write something to remember...=Tulis sesuatu untuk diingat...|Save note=Simpan catatan|No notes yet.=Belum ada catatan.|Your account and preferences.=Akun dan preferensimu.|Signed in as=Masuk sebagai|Currency=Mata uang|Indonesian Rupiah (IDR)=Rupiah (IDR)|Save profile=Simpan profil|Backup data=Cadangkan data|Download backup=Unduh cadangan|Pulihkan backup=Pulihkan cadangan|Made with a little love and lots of lavender=Dibuat dengan cinta dan banyak lavender
|Saved successfully=Berhasil disimpan|Item deleted=Data dihapus|Savings updated=Tabungan diperbarui|Profile updated=Profil diperbarui|Signed out=Sudah keluar|Enter a valid amount=Masukkan nominal yang benar|Delete this item?=Hapus data ini?|How much did you save? (Rp)=Berapa yang kamu tabung? (Rp)`;
const DICT = Object.fromEntries(RAW.split(/\||\n/).filter(Boolean).map(p => p.split("=")));
const T = s => LANG === "id" && DICT[s] || s;
function trText(s) {
  const [, a, core, z] = s.match(/^([\s↪＋]*)([\s\S]*?)([\s→✿🌱☁️✨]*)$/u);
  if (DICT[core]) return a + DICT[core] + z;
  return s.replace(/^Hello, /, "Halo, ")
    .replace(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday) ·/, (m, d) => DICT[d] + " ·")
    .replace(/^General ·/, "Umum ·").replace(/· No deadline$/, "· Tanpa tenggat")
    .replace(/ saved of /, " terkumpul dari ").replace(/% completed$/, "% tercapai");
}
const SKIP = ".row-main b:not(#scheduleList b), .mini-card>b, .note-card>b, .note-card>p, #settingsEmail, #avatar, script, style";
function translate(node) {
  if (node.nodeType === 3) {
    if (node.parentElement?.closest(SKIP)) return;
    const next = trText(node.nodeValue); if (next !== node.nodeValue) node.nodeValue = next;
  } else if (node.nodeType === 1) {
    if (node.tagName === "OPTION" && !node.hasAttribute("value")) node.value = node.textContent;
    if (node.placeholder) node.placeholder = T(node.placeholder);
    node.childNodes.forEach(translate);
  }
}
document.documentElement.lang = LANG;
if (LANG === "id") {
  translate(document.body);
  new MutationObserver(list => list.forEach(m => m.type === "characterData" ? translate(m.target) : m.addedNodes.forEach(translate)))
    .observe(document.body, { childList: true, subtree: true, characterData: true });
}
const picker = document.querySelector("#langSelect");
picker.value = LANG;
picker.onchange = () => { try { localStorage.setItem("bloomora_lang", picker.value); } catch {} location.reload(); };
