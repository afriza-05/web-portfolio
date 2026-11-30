# Cyber Security — Belajar dari Nol

## Ringkasan Singkat
- Target: membangun fondasi Cyber Security dari 0 — dasar jaringan, administrasi Linux/Debian, keamanan web, dan latihan lab/CTF pemula.
- Semua praktik dilakukan di lingkungan lab aman: VM Debian lokal (VirtualBox/VMware) + platform CTF legal (picoCTF, TryHackMe, PortSwigger).
- File ini dipakai sebagai catatan lab/praktik: setiap sesi update bagian `Keputusan & Progres Terakhir` dan `Next Step / Tugas Berikutnya`.
- Fokus metode: learn-by-doing, gratis, urut dari dasar.

## Sumber Repositori GitHub
- `brootware/awesome-cyber-security-university` — https://github.com/brootware/awesome-cyber-security-university — kurikulum gratis berurutan (pre-security, jalur Red/Blue Team pemula, CTF, lab web/OWASP), berbasis learn-by-doing.
- `moeinfatehi/LinuxForCyberSecurityCourse` — https://github.com/moeinfatehi/LinuxForCyberSecurityCourse — kursus Linux untuk cybersecurity: instalasi, CLI, jaringan & firewall, user/permission, apt, log, dan hardening (cocok untuk Debian/Ubuntu).
- `migueltc13/TryHackMe` — https://github.com/migueltc13/TryHackMe — jalur TryHackMe gratis lengkap dengan template pelacakan progres & write-up: Linux, networking, HTTP/DNS, OWASP, SQLi, CTF pemula.
- `CyberChef-Aidoo/Cybersecurity-Learning-Materials` — https://github.com/CyberChef-Aidoo/Cybersecurity-Learning-Materials — indeks sumber resmi gratis (NIST, OWASP, MITRE): networking, OS, security fundamentals, web security, dan lab praktik.
- `Cajac/picoCTF-Writeups` — https://github.com/Cajac/picoCTF-Writeups — 275+ writeup picoCTF (2019–2026) untuk General Skills, web, kripto, forensik; flag sengaja disamarkan agar tidak spoil.

## Roadmap Belajar Bertahap
- **Minggu 1 — Dasar Linux/Debian & terminal**: instal VM Debian 12, belajar navigasi file, `chmod`/user/group, `apt`, `systemd`. Praktik: buat user baru, atur permission, koneksi SSH localhost. Sumber: `LinuxForCyberSecurityCourse` modul 1–4 + `awesome-cyber-security-university` Level 1.
- **Minggu 2 — Dasar jaringan**: model OSI/TCP-IP, DNS, DHCP, subnetting, port, HTTP. Praktik: `ip a`, `ping`, `ss -tuln`, `curl -v`, tangkap paket dengan Wireshark; room THM "Introduction to Networking", "DNS in detail", "HTTP in detail".
- **Minggu 3 — Keamanan web dasar**: HTTP request/response, cookie, OWASP Top 10, proxy (Burp Suite / OWASP ZAP). Praktik: jalankan OWASP Juice Shop/DVWA di VM lokal, lab PortSwigger Web Security Academy level Apprentice + room THM "OWASP Top 10", "SQL Injection".
- **Minggu 4 — Administrasi & hardening Debian**: UFW/nftables, SSH hardening, sudo, cron, update & log (`journalctl`). Praktik: kunci VM sendiri — disable root login, buat aturan firewall, audit log login, dan catat hasilnya di sini.
- **Minggu 5 — CTF pemula**: General Skills, encoding, kripto klasik, forensik dasar. Praktik: selesaikan 5 challenge picoCTF/picoGym, tulis writeup versi sendiri sebelum membaca `Cajac/picoCTF-Writeups`.
- **Minggu 6 — Konsolidasi lab**: rangkai mini-lab (VM Debian + Juice Shop + Wireshark), ulang challenge yang gagal, rapikan catatan. Evaluasi: kepala 1–6 selesai, putuskan fokus berikutnya (Blue Team atau web lebih dalam).

## Keputusan & Progres Terakhir
- 2026-11-30: Catatan dibuat. Status awal — mulai dari 0, belum ada VM/lab aktif; 5 repo di atas dipilih sebagai rujukan utama. Belum ada progres praktik.

## Next Step / Tugas Berikutnya
- Pasang VirtualBox + unduh ISO Debian 12, buat VM pertama dengan jaringan NAT, lalu jalankan `ip a`, `ls -la`, dan `sudo apt update`; catat output dan kesan di bagian progres.
