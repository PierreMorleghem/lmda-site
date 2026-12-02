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
