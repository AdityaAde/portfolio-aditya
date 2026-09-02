# Portfolio Design Format

Dokumen ini menjadi pegangan desain agar arah visual portfolio tetap konsisten saat fitur, konten, dan layout ditambah. Referensi utama berasal dari screenshot yang dikirim: dark developer operating system, terminal/code panels, technical grid, aksen orange-blue, dan nuansa command-line.

## Visual Direction

- Tema utama: developer OS, terminal workspace, system dashboard.
- Background: gelap charcoal dengan grid tipis warna orange redup.
- Aksen utama: orange menyala untuk command, border aktif, tombol utama, highlight nama.
- Aksen kedua: biru untuk teknologi, active system line, dan detail interaktif.
- Bentuk UI: panel terminal, code editor window, repository cards, timeline commits.
- Mood: clean, technical, premium, tidak ramai, tetap mudah dibaca.

## Design Tokens

Warna utama:

- Background: `#242424`
- Panel utama: `rgba(19, 19, 20, 0.9)`
- Panel lembut: `rgba(29, 29, 30, 0.82)`
- Text utama: `#edf0f5`
- Text muted: `#8791a3`
- Orange terminal: `#ff6338`
- Blue accent: `#3b82f6`
- Green status: `#19c37d`

Typography:

- Heading besar: sans-serif, bold, letter spacing `0`.
- UI command/code: monospace.
- Body: sans-serif, line-height lega.
- Jangan pakai font-size berbasis viewport width secara liar; gunakan `clamp()`.

## Page Sections

Urutan section:

1. Hero / Boot Screen
2. About.system
3. Skills.json
4. Career Timeline
5. Projects Repository
6. Contact Console

Setiap section wajib terasa seperti bagian dari satu sistem, bukan blok desain yang berdiri sendiri.

## Hero Format

Desktop:

- Dua kolom.
- Kiri: system pill, headline, tagline, boot card, loaded modules.
- Kanan: code editor / terminal window.
- Headline: `Hello, I'm [Name]`.
- Nama menggunakan gradient orange ke blue.
- CTA berbentuk command/action button: `Run Profile`, `View Projects`.

iPad:

- Tetap dua kolom jika ruang cukup, tetapi gap lebih kecil.
- Code editor boleh turun ke bawah jika teks terasa sempit.
- Boot card tetap terlihat penuh tanpa horizontal overflow.

Mobile:

- Satu kolom.
- Headline tetap dominan tapi tidak memotong layar.
- Code editor berada setelah intro.
- Boot card berubah dari bentuk angled menjadi rounded rectangle biasa agar stabil.

## About Format

Desktop:

- Dua kolom.
- Kiri: profile card dengan avatar/operator table.
- Kanan: terminal log berisi `whoami` dan `cat mission.txt`.
- Semua section heading mengikuti scale compact referensi Abdul: `About.system`, `Skills.json`, `Career.log`, `~/projects`, dan `./contact.exe` harus konsisten.
- Di bawah terminal: stat cards kecil hanya untuk `Experience` dan `Caffeine`. Jangan tampilkan `Projects` di bagian informasi About.

iPad:

- Dua kolom boleh dipertahankan untuk landscape.
- Portrait sebaiknya stack vertikal.

Mobile:

- Satu kolom.
- Profile table berubah menjadi label/value vertikal.
- Avatar tidak boleh melebihi lebar layar.

## Skills Format

Desktop:

- Skill universe memakai WebGL globe dengan `three`, `@react-three/fiber`, dan `@react-three/drei`.
- Globe bergerak otomatis saat idle.
- User bisa drag/swipe untuk rotate; auto-rotate berhenti sementara saat interaksi dan lanjut setelah idle.
- Tidak menampilkan teks `System Core` di tengah globe.
- Skill node mengelilingi sphere dengan icon stack asli dan nama skill tanpa persentase.
- Skill node tidak boleh berada tepat di kutub globe agar tidak terlihat stuck saat globe berputar.
- Icon stack diambil dari package React icon berbasis Simple Icons agar tidak bergantung pada remote image saat runtime.
- Gunakan warna aksen per skill.

iPad:

- Orbit tetap terlihat penuh.
- Skill node boleh lebih dekat ke pusat agar tidak keluar viewport.

Mobile:

- Orbit lebih kecil dan tidak boleh menyebabkan horizontal scroll.
- Label skill tetap terbaca.
- Jika jumlah skill bertambah banyak, pindahkan sebagian ke list/grid di bawah orbit.

## Experience Format

- Heading memakai command `$ git log --stat --oneline`.
- Riwayat kerja tampil sebagai timeline vertikal dengan garis tengah, marker commit, date pill, dan kartu commit bergaya terminal.
- Kartu career berisi commit hash, branch pill, company label, role, company, employment type, location, bullet highlights, project, stack badge, dan diff footer.
- Konten LinkedIn diringkas menjadi poin berdampak; jangan menempelkan seluruh deskripsi panjang jika membuat kartu terlalu tinggi.
- Desktop menggunakan pola alternating left/right seperti referensi Abdul.
- Mobile menjadi satu kolom dengan garis timeline di kiri.

Desktop:

- Timeline vertikal di tengah.
- Experience card bergantian kiri/kanan.
- Date pill berada di sisi lawan card.
- Isi card menyerupai commit log: role, company, summary, tech badges, diff footer.

iPad:

- Timeline boleh tetap tengah untuk landscape.
- Untuk portrait, timeline pindah ke kiri dan card full width.

Mobile:

- Timeline selalu di kiri.
- Semua card satu kolom.
- Date pill masuk ke dalam card agar tidak overflow.

## Projects Format

- Tidak memakai sidebar/menu `Repositories`; tampilkan langsung pinned project cards.
- Project card boleh memakai mockup image asli dari project, ditampilkan sebagai preview 16:9 di bagian atas kartu.
Desktop:

- Layout dua area.
- Kiri: repository list sticky.
- Kanan: pinned project cards 2 kolom.
- Project card punya status `Public`, deskripsi, tech badges, language, stats, dan CTA kecil.

iPad:

- Landscape boleh dua area.
- Portrait repo list pindah ke atas.
- Cards 1-2 kolom tergantung ruang.

Mobile:

- Repository list di atas.
- Project cards satu kolom.
- Footer project tetap satu baris jika cukup, boleh wrap jika sempit.

## Contact Format

Desktop:

- Dua kolom.
- Kiri: `contact_info.json` terminal.
- Kanan: form `mail.compose`.
- Footer di bawah dengan identitas dan stack.

iPad:

- Dua kolom jika landscape.
- Portrait stack vertikal.

Mobile:

- Satu kolom.
- Form input name/email stack vertikal.
- Header/meta contact boleh wrap.

## Clean Architecture Rules

- `app/page.tsx` hanya menjadi entry point tipis.
- Data portfolio disimpan di `src/features/portfolio/data/portfolio.ts`.
- Komponen kecil reusable ada di `src/features/portfolio/components`.
- Section besar ada di `src/features/portfolio/sections`.
- Wrapper page ada di `components/portfolio/PortfolioPage.tsx`.
- Saat menambah konten, edit data dulu. Ubah layout hanya jika kebutuhan visual berubah.
- Hindari hardcode konten berulang di section.

## Responsive Breakpoints

Target utama:

- Desktop/web: `>= 1024px`
- iPad/tablet: `641px - 1023px`
- Mobile: `<= 640px`

Aturan umum:

- Tidak boleh ada horizontal scroll.
- Text tidak boleh overlap dengan card, button, atau section berikutnya.
- Panel terminal boleh scroll horizontal hanya untuk code block.
- Card radius maksimal sekitar `8px` kecuali avatar/orbit/status pill.
- Jangan membuat section dalam card besar. Section tetap full-width, card hanya untuk item/panel.

## Interaction Rules

- Anchor navigation menggunakan section id: `#about`, `#skills`, `#experience`, `#projects`, `#contact`.
- Shortcut rail berada di kanan desktop untuk direct ke tiap section: `Home`, `About`, `Skills`, `Career`, `Projects`, `Contact`.
- Shortcut rail hanya menampilkan icon dan label untuk section aktif. Section lain tampil sebagai titik hitam kecil di jalur vertikal.
- Label shortcut adalah tooltip, jadi hanya muncul saat hover/focus pada node. Active node boleh menampilkan icon dan dashed ring tanpa label permanen.
- Saat hover/focus pada titik inactive, titik membesar dan menampilkan icon section tersebut bersama tooltip.
- Dashed ring harus center terhadap active circle, tidak boleh bergeser mengikuti animasi tooltip.
- Pada mobile, shortcut rail berubah menjadi dock bawah agar tidak menutup konten utama.
- Tombol utama harus terlihat seperti command/action.
- Hover boleh memakai border glow tipis, bukan animasi berlebihan.
- Form contact boleh memakai `mailto:` untuk versi awal.

## Content Placeholders To Replace

Ganti data ini saat informasi asli sudah siap:

- Nama lengkap
- Role utama
- Lokasi
- Email
- GitHub
- LinkedIn
- Bio singkat
- Mission statement
- Skill list dan level
- Pengalaman kerja
- Project unggulan
- Foto/avatar

## Do Not

- Jangan ubah arah visual menjadi landing page corporate biasa.
- Jangan gunakan palette pastel, cream, atau dominan purple.
- Jangan memakai hero split image-card marketing.
- Jangan menaruh card di dalam card.
- Jangan menambah teks instruksi visual di dalam UI.
- Jangan membuat section terlalu dekoratif sampai mengalahkan konten.
