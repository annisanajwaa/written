// Ganti dua baris ini (Supabase > Project Settings > API). Pakai anon/publishable key saja.
const URL_PROJECT = "https://dvpbpumdedmakeliqylm.supabase.co";
const ANON_KEY = "sb_publishable_AikJoFM0fhG9vvdAVfseyQ_IsrZeoMD";
const db = supabase.createClient(URL_PROJECT, ANON_KEY);
const $ = s => document.querySelector(s);
const tanggal = d => new Date(d).toLocaleDateString("id-ID", {day:"numeric", month:"long", year:"numeric"});

// dipakai halaman baca dan pratinjau editor
function tampil(el, t) {
  el.className = "tulisan " + t.template;
  el.innerHTML = '<h1></h1><img alt=""><div class="badan"></div>';
  el.querySelector("h1").textContent = t.judul;
  const img = el.querySelector("img");
  if (t.foto) img.src = t.foto; else img.remove();
  const b = el.querySelector(".badan");
  b.innerHTML = t.isi; // aman: hanya pemilik yang bisa menulis (lihat setup.sql)
  b.style.cssText = t.gaya || "";
}
