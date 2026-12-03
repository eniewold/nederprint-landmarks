# Nicolaas (Benschop)

De hervormde Grote of Sint-Nicolaaskerk staat aan Dorp 210 in Benschop en is rijksmonument 8952. Het model omvat BAG-pand `0331100000251904`. De westtoren en het eenbeukige schip liggen in de lengterichting van de kerk. De noordelijke en zuidelijke transeptarmen, het lagere koor met driezijdige sluiting en de kleine aanbouwen zijn afzonderlijke bouwdelen.

## Bronnen en maten

- De BAG-omtrek, de luchtfoto en de dakvlakken van 3DBAG bepalen de plattegrond, richting en hoofdvormen. De nok van het schip ligt circa 17,3 m boven maaiveld. De transeptnokken en de koornok liggen circa 14,8 m boven maaiveld. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000251904) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De AHN-terreinmediaan rond de kerk is 1,10 m NAP. De AHN4-punten boven de toren reiken tot 38,86 m NAP. In de PDOK-reconstructie uit de kaartapp ontbreken de bovenste dakvlakken van de spits. Vier schuine aanzichten van model en reconstructie zijn naast foto’s gelegd om de bouwdelen en het torenprofiel te controleren. [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [AHN-puntenviewer](https://viewer.pointclouds.nl/) · [RCE](https://monumentenregister.cultureelerfgoed.nl/monumenten/8952) · [RHC Rijnstreek](https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/benschop/nederlands-hervormde-kerk/) · [Bronfoto’s](https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Nicolaaskerk_(Benschop))

De spits is op 39,08 m NAP gezet, circa 0,22 m hoger dan het hoogste bruikbare AHN4-punt. De overgang van de torenromp naar de achtzijdige spits, de precieze positie en diepte van raam- en deurrecessen, de steunberen en het dakje van het zuidportaal zijn geschat uit de foto’s, luchtfoto en hoogteprofielen. Kleine onderdelen zoals het torenkruis, het uurwerk, het maaswerk en loodslabben zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator bouwt uit dakvlakken en bouwdelen en verenigt ze tot één gesloten volume. De modelcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 37,3 × 25,2 × 38,5 mm op schaal 1:1000. De voet steekt 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-nicolaas-benschop.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.00943/4.97831/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
