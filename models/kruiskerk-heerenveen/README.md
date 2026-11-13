# Kruiskerk (Heerenveen)

Voormalige Gereformeerde kerk aan de Burgemeester Falkenaweg 12, in 1921 gebouwd naar een ontwerp van A. Nauta en C. Draaisma. Het is een van de eerste kerken met opgaand muurwerk van gewapend beton. De kerk heeft een T-vormige plattegrond en geen toren. Sinds 2021 is ze verbouwd tot zorgwoningen. De nieuwe vleugel aan de zuidwestkant hoort bij hetzelfde BAG-pand en zit daarom ook in het model.

De 3D BAG (LoD2.2, AHN5) en het AHN-DSM bepalen de ligging en de hoofdvorm. Het maaiveld ligt op circa NAP +0,40 m. Beide armen hebben hun nok op NAP +15,82 m en een dakhelling van 46 graden. De topgevels lopen door tot NAP +16,17 m. De hoekbouwen hebben een plat dak op NAP +7,6 m, de verbindingsbouw op NAP +5,2 m en de zorgvleugel op NAP +10,1 m, met een rand op NAP +7,1 m.

- Oorsprong: het kruispunt van de nokken. De X-as wijst naar de achtergevel (noordoost, 37,7 graden), de Y-as naar de noordwestelijke topgevel van het dwarsschip.
- Onderdelen (één node `building:kerk`):
  - het dwarsschip met topgevels en de arm erdoor als zadeldaken op vlakvergelijkingen;
  - gevelranden van 0,35 m boven het dak en hoeklisenen;
  - twee hoekbouwen met plat dak en de consistorie met zadeldak tegen de achtergevel;
  - de verbindingsbouw voor de voorgevel;
  - de zorgvleugel met trappenhuis en besloten tuin (daarom genus 1);
  - blinde nissen van 0,4 m voor de grote rondboogvensters in de topgevels, het roosvenster in de voorgevel en de vensters en deuren in de zijgevels.
- Geschat: de plaats en maat van de vensters (uit foto's) en de randen van de zorgvleugel (uit de 3D BAG en de luchtfoto). Het AHN-DSM is ouder dan de verbouwing.
- Weggelaten: het ingangsportaal voor de voorgevel (staat nu binnen de verbindingsbouw), dakramen en ventilatiekappen (< 0,9 m), de zonnepanelen op de vleugel en de vensters in de gevels van de vleugel.
- Bronnen: [Reliwiki](https://www.reliwiki.nl/index.php?title=Heerenveen,_Burgemeester_Falkenaweg_12_-_Kruiskerk_(1921_-_2012)), [Wikipedia](https://nl.wikipedia.org/wiki/Kruiskerk_(Heerenveen)), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kruiskerk,_Heerenveen), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0074100000350059), PDOK AHN en luchtfoto.
- BAG-pand: 0074100000350059; gemeentelijk monument.
- Printbestanden: `kruiskerk-heerenveen-1-100.stl` en `kruiskerk-heerenveen-1-1000.stl`.
- [Controle op de kaart](http://localhost:3000/kaart/52.95585/5.92627/200/1x1/0).

De 1:1000-export is gecontroleerd: het model is één solid en wordt zonder extra ondersteuning geprint (volumetoename < 3 %). Het PDOK-pand verdwijnt uit de export.
