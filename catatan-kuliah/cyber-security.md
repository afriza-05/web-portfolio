# Cyber Security — Belajar dari Nol

## Ringkasan Singkat
- Target: membangun fondasi Cyber Security dari 0 — dasar jaringan, administrasi Linux/Debian, keamanan web, dan latihan lab/CTF pemula.
- Lingkungan praktik sudah terpasang: dual-boot Debian 13 Testing (host) dan VM Ubuntu 26.04 Desktop bernama `kafka-vm` di VirtualBox; latihan CTF memakai platform legal (picoCTF, TryHackMe, PortSwigger).
- File ini dipakai sebagai catatan lab/praktik: setiap sesi update bagian `Keputusan & Progres Terakhir` dan `Next Step / Tugas Berikutnya`.
- Fokus metode: learn-by-doing, gratis, urut dari dasar.

## Sumber Repositori GitHub
- `brootware/awesome-cyber-security-university` — https://github.com/brootware/awesome-cyber-security-university — kurikulum gratis berurutan (pre-security, jalur Red/Blue Team pemula, CTF, lab web/OWASP), berbasis learn-by-doing.
- `moeinfatehi/LinuxForCyberSecurityCourse` — https://github.com/moeinfatehi/LinuxForCyberSecurityCourse — kursus Linux untuk cybersecurity: instalasi, CLI, jaringan & firewall, user/permission, apt, log, dan hardening (cocok untuk Debian/Ubuntu).
- `migueltc13/TryHackMe` — https://github.com/migueltc13/TryHackMe — jalur TryHackMe gratis lengkap dengan template pelacakan progres & write-up: Linux, networking, HTTP/DNS, OWASP, SQLi, CTF pemula.
- `CyberChef-Aidoo/Cybersecurity-Learning-Materials` — https://github.com/CyberChef-Aidoo/Cybersecurity-Learning-Materials — indeks sumber resmi gratis (NIST, OWASP, MITRE): networking, OS, security fundamentals, web security, dan lab praktik.
- `Cajac/picoCTF-Writeups` — https://github.com/Cajac/picoCTF-Writeups — 275+ writeup picoCTF (2019–2026) untuk General Skills, web, kripto, forensik; flag sengaja disamarkan agar tidak spoil.

## Roadmap Belajar Bertahap
- **Minggu 1 — Dasar Linux/Debian & terminal**: pakai Debian 13 Testing (dual-boot) dan `kafka-vm` (Ubuntu 26.04 Desktop) yang sudah ada, tanpa instal ulang. Belajar navigasi file, `chmod`/user/group, `apt`, `systemd`. Praktik: bandingkan `ip a`, `ls -la`, `sudo apt update` di kedua sistem, buat user baru, atur permission, koneksi SSH localhost. Sumber: `LinuxForCyberSecurityCourse` modul 1–4 + `awesome-cyber-security-university` Level 1.
- **Minggu 2 — Dasar jaringan**: model OSI/TCP-IP, DNS, DHCP, subnetting, port, HTTP. Praktik: `ip a`, `ping`, `ss -tuln`, `curl -v`, tangkap paket dengan Wireshark; room THM "Introduction to Networking", "DNS in detail", "HTTP in detail".
- **Minggu 3 — Keamanan web dasar**: HTTP request/response, cookie, OWASP Top 10, proxy (Burp Suite / OWASP ZAP). Praktik: jalankan OWASP Juice Shop/DVWA di `kafka-vm` (Ubuntu 26.04) atau Debian 13 Testing, lab PortSwigger Web Security Academy level Apprentice + room THM "OWASP Top 10", "SQL Injection".
- **Minggu 4 — Administrasi & hardening Debian**: UFW/nftables, SSH hardening, sudo, cron, update & log (`journalctl`). Praktik: harden keduanya — disable root login, buat aturan firewall, audit log login, lalu catat perbedaan Debian 13 Testing vs `kafka-vm` di sini.
- **Minggu 5 — CTF pemula**: General Skills, encoding, kripto klasik, forensik dasar. Praktik: selesaikan 5 challenge picoCTF/picoGym, tulis writeup versi sendiri sebelum membaca `Cajac/picoCTF-Writeups`.
- **Minggu 6 — Konsolidasi lab**: rangkai mini-lab (Debian 13 Testing + `kafka-vm` Ubuntu 26.04 + Juice Shop + Wireshark), ulang challenge yang gagal, rapikan catatan. Evaluasi: Minggu 1–6 selesai, putuskan fokus berikutnya (Blue Team atau web lebih dalam).

## Keputusan & Progres Terakhir
- 2026-11-30: Catatan dibuat dan environment disesuaikan — dual-boot Debian 13 Testing + VM `kafka-vm` (Ubuntu 26.04 Desktop, VirtualBox) sudah terpasang. Status awal — mulai dari 0, 5 repo di atas dipilih sebagai rujukan utama.
- 2026-11-30 — Minggu 1, praktik di `kafka-vm` (Ubuntu 26.04 Desktop): `ip a` menunjukkan interface `lo` (127.0.0.1/8) dan `enp0s3` (10.0.2.15/24, NAT VirtualBox) aktif; `ls -la` di home `rifqi` menampilkan file/folder tersembunyi (`.ssh`, `.bashrc`, `.bash_history`, `.vboxclient-*`) serta artefak lab Big Data (`hadoop`, `kafka_2.13-3.5.1`, `data_uji_256mb.bin`); `sudo apt update` berhasil membaca repo Ubuntu (`resolute`) dengan 216 paket upgradable.

## Next Step / Tugas Berikutnya
- Jalankan `ip a`, `ls -la`, dan `sudo apt update` di dual-boot Debian 13 Testing, lalu bandingkan hasilnya dengan catatan `kafka-vm` di atas.
