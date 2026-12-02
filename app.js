// À compléter : adresse e-mail qui reçoit les demandes de réservation
var CONTACT_EMAIL = "info@lmda.be";
document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = new FormData(e.target);
  var body = "Nom : " + f.get("nom") + "\nContact : " + f.get("contact") + "\nSalle : " + f.get("salle") + "\n\n" + f.get("message");
  if (!CONTACT_EMAIL) {
    alert("Le formulaire n'est pas encore relié à une adresse e-mail.");
    return;
  }
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Demande de réservation – " + f.get("salle")) + "&body=" + encodeURIComponent(body);
});
