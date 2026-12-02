var ACCESS_KEY = "25765673-8786-4f22-8e18-82f643ef32f7";
var form = document.getElementById("form");
var statusEl = document.getElementById("status");
var btn = form.querySelector("button[type=submit]");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var f = new FormData(form);
  if (f.get("botcheck")) { return; }
  btn.disabled = true;
  btn.textContent = "Envoi en cours…";
  statusEl.textContent = "";
  var payload = {
    access_key: ACCESS_KEY,
    subject: "Demande de réservation – " + f.get("salle"),
    from_name: "Site La Maison des Artistes",
    nom: f.get("nom"),
    contact: f.get("contact"),
    salle: f.get("salle"),
    message: f.get("message"),
    botcheck: ""
  };
  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (d.success) {
        form.reset();
        statusEl.textContent = "Merci ! Votre demande a bien été envoyée. Nous vous répondons rapidement.";
        statusEl.className = "ok";
      } else {
        throw new Error(d.message || "Erreur");
      }
    })
    .catch(function () {
      statusEl.textContent = "L'envoi a échoué. Merci de réessayer ou de nous écrire à info@lmda.be.";
      statusEl.className = "err";
    })
    .then(function () {
      btn.disabled = false;
      btn.textContent = "Envoyer ma demande";
    });
});

/* Agrandissement des photos des salles */
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.gallery img'));
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo agrandie');
  box.hidden = true;
  box.innerHTML =
    '<button type="button" class="lb-close" aria-label="Fermer">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Photo précédente">&#8249;</button>' +
    '<img alt="">' +
    '<button type="button" class="lb-next" aria-label="Photo suivante">&#8250;</button>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var prev = box.querySelector('.lb-prev');
  var next = box.querySelector('.lb-next');
  var current = 0;
  var opener = null;

  function show(i) {
    current = (i + imgs.length) % imgs.length;
    big.src = imgs[current].currentSrc || imgs[current].src;
    big.alt = imgs[current].alt;
  }
  function open(i) {
    opener = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  }
  if (imgs.length < 2) { prev.style.display = 'none'; next.style.display = 'none'; }

  imgs.forEach(function (im, i) {
    im.setAttribute('tabindex', '0');
    im.setAttribute('role', 'button');
    im.setAttribute('aria-label', 'Agrandir la photo : ' + im.alt);
    im.addEventListener('click', function () { open(i); });
    im.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });
  prev.addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  next.addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box || e.target === big) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });
})();
