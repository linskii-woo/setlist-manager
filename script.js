let songZaehler = 0;

function songHinzufuegen() {
    songZaehler++;
    let aktuelleId = songZaehler;
    let songname = document.getElementById("songname").value;
    let kuenstler = document.getElementById("kuenstler").value;
    let status = document.getElementById("status").value;
    
    if (status === "Bereit") {
        let liste = document.getElementById("songliste");
        let neuerEintrag = document.createElement("li");
        neuerEintrag.id = "liste-" + aktuelleId;
        neuerEintrag.innerHTML = "<span class=\"sortier-griff\">≡</span> " + songname + " - " + kuenstler;
        liste.appendChild(neuerEintrag);
    }

    let tabelle = document.getElementById("songtabelle");
    let neueZeile = document.createElement("tr");
    neueZeile.id = "zeile-" + aktuelleId;
    neueZeile.innerHTML = "<td>" + songname + "</td><td>" + kuenstler + "</td><td><select class=\"form-control\" onchange=\"statusGeaendert(this)\"><option value=\"Neu\">Neu</option><option value=\"In Arbeit\">In Arbeit</option><option value=\"Bereit\">Bereit</option></select></td><td><button onclick=\"songLoeschen(this)\">Löschen</button></td>";
    tabelle.appendChild(neueZeile);
    document.getElementById("songname").value = "";
    document.getElementById("kuenstler").value = "";
    document.getElementById("status").value = "Neu";
}

function statusGeaendert(dropdown) {
    let neuerStatus = dropdown.value;
    let zeile = dropdown.parentElement.parentElement;
    
    let songname = zeile.cells[0].innerHTML;
    let kuenstler = zeile.cells[1].innerHTML;
    let listeId = zeile.id.replace("zeile", "liste");
    
    if (neuerStatus === "Bereit") {
        let liste = document.getElementById("songliste");
        let neuerEintrag = document.createElement("li");
        neuerEintrag.id = listeId;
        neuerEintrag.innerHTML = "<span class=\"sortier-griff\">≡</span> " + songname + " - " + kuenstler;
        liste.appendChild(neuerEintrag);
    }
}

function songLoeschen(button) {
    let zeile = button.parentElement.parentElement;
    let listeId = zeile.id.replace("zeile", "liste");
    let listenEintrag = document.getElementById(listeId);
    if (listenEintrag !== null) {
        listenEintrag.remove();
    }
    zeile.remove();
}

// SortableJS aktivieren – macht die Setlist per Drag & Drop sortierbar
Sortable.create(document.getElementById("songliste"), {
    handle: ".sortier-griff", // nur am ≡ Symbol kann man anfassen
    animation: 150            // 150ms Animation beim Verschieben
});