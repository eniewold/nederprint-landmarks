# Sint Vincentiuskerk (Volendam)

De katholieke kerk aan het Kerkepad is in 1860 gebouwd naar een ontwerp van
Theo Molkenboer. A. C. Bleijs breidde haar uit in 1880–1882 en 1907–1908.
Het gebouw is een gemeentelijk monument. Het model omvat de drie beuken,
de westtoren met ingesnoerde naaldspits, de veelhoekige westelijke
zijkapellen, de kruisbeuken, de tweezijdige koorsluiting, de sacristieën en
de lage aanbouwen.

## Plaats en metingen

- RD-oorsprong (133947, 500979). De lokale X-as volgt de nok van de
  fronttoren naar het koor en staat in RD 63,97° linksom vanaf het oosten.
- BAG-pand `0385100000006354`, met een geregistreerde voetafdruk van
  1444,33 m². De lage verbindingsbouw hoort bij het kerkmodel. De pastorie
  blijft het afzonderlijke PDOK-pand `0385100000002868`.
- De referentie voor het maaiveld rond de kerk is −0,60 m NAP. De nok van
  het schip ligt op +18,54 m NAP en die van de kruisbeuken op +18,77 m NAP.
  De torenkroon ligt op +24,94 m NAP. De hoogste AHN5-retour op de spits
  ligt op +38,20 m NAP. De gemodelleerde spitspunt ligt op +38,25 m NAP.
- Tien dakkapellen zijn gelokaliseerd met het hoogteverschil tussen het
  AHN-DSM en de dakvlakken. De flanken, nokken en hoogtes van de
  verschillende kappen volgen de 3D BAG en het AHN.
- De aanzet en facetten van de spits, de profielen van de dakkapellen, de
  borstweringen en steunberen, de diepte van de blinde gevelnissen en
  enkele lage dakaansluitingen zijn op basis van de bronfoto’s benaderd.
  De kleine galmlamellen, het maaswerk en de bekroning boven de
  spitspunt zijn vanwege hun geringe dikte weggelaten.

## Reproduceren en controleren

```sh
node scripts/generate-sint-vincentiuskerk-volendam.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 53,6 × 35,4 × 39,7 mm. De generator controleert of het volume gesloten
is, genus 0 heeft en geen vlakken met een te vlakke onderzijde heeft.

De vier vergelijkingsbeelden met de PDOK 3D Basisvoorziening zijn beoordeeld
aan de hand van schuine bronfoto’s. Vanuit het noordoosten komen de
koorsluiting en de lage sacristieën uit. Het zuidoostelijke aanzicht toont
de dakkapellen en de ritmiek van vensters en steunberen aan de kant van het
Markermeer. Vanaf het zuidwesten zijn de drie ingangen, de westkapellen en
de wijzerplaten en galmnissen van de toren zichtbaar. De noordwestzijde
toont de hoge kruisbeukvensters en de korte verbindingsbouw.

## Bronnen

- [Kerkenvisie van Edam-Volendam](https://www.edam-volendam.nl/download/regelgeving/Overig/Kerkenvisie%20Edam-Volendam%2028%20september%202023.pdf#page=39)
- [Open Monumentendag](https://www.openmonumentendag.nl/monument/rk-vincentiuskerk/)
- [Schuine gevelbeelden en RCE-foto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Vincentiuskerk_(Volendam))
- [Schuine luchtfoto vanaf het Markermeer](https://www.nieuw-volendam.nl/dronefotos-van-edam-en-volendam/)
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0385100000006354)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
