// Fills the About Us photo slots from data/about.json.
// Empty slots stay as grey placeholders until the client uploads a photo.
(function () {
  function setPhoto(slot, src) {
    var img = document.querySelector('[data-about="' + slot + '"]');
    if (!img) return;
    if (src) {
      img.src = src;
      img.alt = "";
      img.hidden = false;
    } else {
      img.hidden = true;
    }
  }

  fetch("data/about.json", { cache: "no-store" })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      setPhoto("intro", data.introImage);
      (data.gallery || []).forEach(function (src, i) { setPhoto("gallery-" + i, src); });
      setPhoto("mission", data.missionImage);
    })
    .catch(function () { /* placeholders stay in place */ });
})();
