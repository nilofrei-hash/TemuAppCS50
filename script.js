const Liste = [];

class Produkt {
  constructor(name, price, description, image, category) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.image = image;
    this.category = category; // Tippfehler korrigiert
    Liste.push(this);
  }
}



const hammer = new Produkt(
  "Profi-Hammer",
  12.99,
  "Ergonomischer Hammer für Heimwerker.",
  "https://via.placeholder.com/150?text=Hammer", 
  "Werkzeuge"
);

const schraubenzieher = new Produkt(
  "Schraubenzieher-Set",
  19.95,
  "6-teiliges Set für alle gängigen Schrauben.",
  "https://via.placeholder.com/150?text=Schraubenzieher",
  "Werkzeuge"
);

const zange= new Produkt(
  "Kombizange",
  9.50,
  "Robuste Zange zum Greifen und Schneiden.",
  "https://via.placeholder.com/150?text=Zange",
  "Werkzeuge"
);

const saege = new Produkt(
  "Handsäge",
  15.00,
  "Scharfe Säge für Holz und Kunststoff.",
  "https://via.placeholder.com/150?text=Saege",
  "Werkzeuge"
);

const bohrmaschine = new Produkt(
  "Akkubohrschrauber",
  89.99,
  "Kraftvoller Bohrer mit zwei Akkus.",
  "https://via.placeholder.com/150?text=Bohrmaschine",
  "Werkzeuge"
);
const tshirt = new Produkt(
  "Basic T-Shirt",
  9.99,
  "Bequemes Baumwoll-Shirt in verschiedenen Farben.",
  "https://via.placeholder.com/150?text=T-Shirt",
  "Kleidung"
);

const jeans = new Produkt(
  "Blue Jeans",
  49.95,
  "Klassische Jeans im Five-Pocket-Style.",
  "https://via.placeholder.com/150?text=Jeans",
  "Kleidung"
);

const pullover = new Produkt(
  "Wollpullover",
  35.00,
  "Warmer Pullover für kalte Tage.",
  "https://via.placeholder.com/150?text=Pullover",
  "Kleidung"
);

const jacke = new Produkt(
  "Regenjacke",
  55.50,
  "Wasserabweisende Jacke mit Kapuze.",
  "https://via.placeholder.com/150?text=Jacke",
  "Kleidung"
);

const schuhe = new Produkt(
  "Sneaker",
  65.00,
  "Stylische und bequeme Freizeitschuhe.",
  "https://via.placeholder.com/150?text=Sneaker",
  "Kleidung"
);












const Kategorien = document.getElementById("Kategorien");
Kategorien.addEventListener("change", (event) => {
    const Gesucht = event.target.value;
    deineFunktion(Gesucht);
}); 







function deineFunktion(auswahl) {
   
    const container = document.querySelector("main"); // RICHTIG
    
    
    if (!container) {
        console.error("Fehler: Das Element mit der ID 'produkt-anzeige' wurde nicht im HTML gefunden.");
        return;
    }

  
    container.innerHTML = "";

    // 3. Die Liste filtern basierend auf der Auswahl
    // Wenn "Alle" ausgewählt ist (falls du so eine Option einbaust), nehmen wir die ganze Liste,
    // andernfalls filtern wir exakt nach der Kategorie.
    const gefilterteProdukte = (auswahl === "Alle" || auswahl === "") 
        ? Liste 
        : Liste.filter(produkt => produkt.category === auswahl);

    // 4. Per Schleife durch alle gefilterten Produkte gehen und das HTML erzeugen
    gefilterteProdukte.forEach(produkt => {
        // Hier bauen wir die HTML-Struktur für eine einzelne Temu-Produktkarte
        const produktKarte = `
            <div class="produkt-card">
                <div class="bild-container">
                    <img src="${produkt.image}" alt="${produkt.name}">
                </div>
                <div class="produkt-info">
                    <h3 class="produkt-titel">${produkt.name}</h3>
                    <p class="produkt-beschreibung">${produkt.description}</p>
                    <div class="preis-zeile">
                        <span class="aktueller-preis">${produkt.price.toFixed(2)} €</span>
                    </div>
                    <button class="warenkorb-btn" onclick="inDenWarenkorb('${produkt.name}')">
                        In den Warenkorb
                    </button>
                </div>
            </div>
        `;
        
        // Die eben gebaute Karte wird an den Container angehängt
        container.innerHTML += produktKarte;
    });
}

deineFunktion("Alle");