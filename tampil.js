// menggantikan tampil() di config.js, jadi config.js tidak perlu diubah
function tampil(el, t) {
  el.className = "tulisan " + t.template;
  el.style.cssText = t.gaya || "";
  el.innerHTML = '<div class="lembar"><h1></h1><div class="kolom"><img alt=""><div class="badan"></div></div></div>';
  el.querySelector("h1").textContent = t.judul;
  const img = el.querySelector("img");
  if (t.foto) img.src = t.foto; else img.remove();
  el.querySelector(".badan").innerHTML = t.isi;
  const bg = el.style.getPropertyValue("--bg").trim();
  if (bg && t.template !== "surat") { // warna teks menyesuaikan gelap/terang latar
    const [r,g,b] = [1,3,5].map(i => parseInt(bg.substr(i,2),16));
    el.style.color = r*.299 + g*.587 + b*.114 < 140 ? "#ffffff" : "#171314";
  }
}
