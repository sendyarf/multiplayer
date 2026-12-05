// Popup per region — tambahkan link per negara di daftar bawah ini.
// Kunci = kode negara 2 huruf (ID, SG, MY, dst). Negara yang tidak
// terdaftar, atau daftarnya kosong, tidak akan memunculkan popup.
var popupUrlsByRegion = {
  ID: [
    "https://goeco.mobi/IhQFtPLs",
    "https://goeco.mobi/b8Imhcff",
    "https://invl.io/clnscke",
    "https://invl.io/clnsckw",
    "https://vt.tokopedia.com/t/ZS9SMrpS9Vab8-dQjYZ/",
    "https://vt.tokopedia.com/t/ZS9BwY4dLVhDp-z4opa/",
    "https://blog.vctria.com/2026/10/lost-manga-panel-comicscan-finds-its.html",
    "https://uplcm.com/4/10581428"
  ],
  SG: [
    "https://invl.me/cloc3fv",
    "https://uplcm.com/4/10581428"
  ],
  MY: [
    "https://invl.me/cloc3gu",
    "https://uplcm.com/4/10581428"
  ],
  // GLOBAL = untuk negara lain di luar daftar di atas
  GLOBAL: [
    "https://uplcm.com/4/10581428"
  ]
};

var lastPopupTime = 0;
var visitorCountry = null; // diisi hasil deteksi region

// Deteksi negara pengunjung via Cloudflare trace (gratis, tanpa API key)
function detectCountry() {
  fetch("https://www.cloudflare.com/cdn-cgi/trace")
    .then(function (r) { return r.text(); })
    .then(function (t) {
      var m = t.match(/loc=([A-Z]{2})/);
      if (m) visitorCountry = m[1];
    })
    .catch(function () { /* gagal deteksi = popup tidak muncul */ });
}
detectCountry();

function openPopup() {
  if (!visitorCountry) { detectCountry(); return; }
  var urls = popupUrlsByRegion[visitorCountry] || popupUrlsByRegion.GLOBAL;
  if (!urls || urls.length === 0) return;
  var currentTime = new Date().getTime();
  if (currentTime - lastPopupTime >= 600000) {
    var randomUrl = urls[Math.floor(Math.random() * urls.length)];
    window.open(randomUrl, "", "width=950,height=650,toolbar,location,status,scrollbars,menubar,resizable");
    lastPopupTime = currentTime;
  }
}

document.addEventListener("click", function () {
  openPopup();
});
