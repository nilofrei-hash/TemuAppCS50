Liste = [];


class Werkzeug {
  constructor(name, price, description, image, Catergory) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.image = image;
    this.Catergory = Catergory;
    Liste.push(this);
  }
}
const Schraube = new Werkzeug("Schraube", 0.5, "Eine kleine Schraube für verschiedene Anwendungen.", "images/schraube.jpg", "Schrauben");
export default Liste;