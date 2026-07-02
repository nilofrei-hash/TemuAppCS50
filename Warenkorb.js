let gespeicherterWarenkorb = JSON.parse(localStorage.getItem("meinWarenkorb")) || [];

const Warenkorb = document.getElementById("Warenkorb");
for(let i = 0; i < gespeicherterWarenkorb.length; i++){
    const Preis = document.createElement("h3");
    const Bild = document.createElement("img");
    const Name = document.createElement("h3");
    Bild.src = gespeicherterWarenkorb[i].image;
    Bild.alt = gespeicherterWarenkorb[i].name;
    Name.innerText = gespeicherterWarenkorb[i].name;
    Warenkorb.appendChild(Name);
    Warenkorb.appendChild(Bild);
    Preis.innerText = gespeicherterWarenkorb[i].preis;
    Warenkorb.appendChild(Preis);
    const Auswahl = document.createElement("<select name=Löschen></select>");
    Auswahl.innerHTML = "<option value=löschen>Löschen</option>";
 
}
