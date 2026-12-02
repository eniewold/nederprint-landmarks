# Hervormde kerk (Markenbinnen)

Deze zaalkerk aan de Dorpsstraat 43 verving in 1704 een middeleeuwse kapel. Het rijksmonument heeft een driezijdig koor, een gepleisterde voorgevel en een houten kloktoren. Het kerkenpaspoort vermeldt een restauratie in 1984–1985 en huidig cultureel gebruik. De kerk is ook een gemeentelijke trouwlocatie. De BAG vermeldt administratief bouwjaar 1780. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/35860) · [Gemeentelijk kerkenpaspoort](https://www.erfgoedalkmaar.nl/wp-content/uploads/sites/3/2021/03/20201230_kerkenvisieAlkmaartussenrapportage-web-DEF.pdf#page=65) · [Trouwlocaties gemeente Alkmaar](https://www.alkmaar.nl/trouwlocaties/)

## Metingen en modelopbouw

- De BAG-voetafdruk van 137,49 m² omvat de kerk, de lage houten entree en de voetafdrukken van de steunberen. Het model vervangt `NL.IMBAG.Pand.0365100000000567`. De houten toren staat binnen dat pand. De naastgelegen bebouwing op BAG-pand `0365100000001114` ligt circa 0,84 m van de kerk. [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000000567)
- De RD-oorsprong is [113944, 504935]. De x-as loopt van de voorgevel naar het koor onder 10,19° ten opzichte van RD-oost. Twintig geldige AHN-DTM-monsters rond het gebouw liggen tussen NAP −1,06 en −0,21 m, met een mediaan rond NAP −0,56 m. Dat is het modelnulpunt. De basis op lokaal −0,67 m sluit aan op het aflopende terrein. De hoofdnok ligt rond NAP +10,35 m. De hoogste relevante AHN-DSM-retour van de spits ligt op NAP +15,41 m. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- De hoofdvlakken van het zadeldak en de drie koorschilden volgen de hellingen uit AHN en 3DBAG. De houten entree, trapeziumvormige voorgevel, steunberen, vierkante toren, uitkragende kroonlijst en spits zijn afzonderlijke bouwdelen. De rondbogen, de oculus in de voorgevel, de wijzerplaat aan de zuidkant en de galmvelden zijn gemodelleerd in reliëf. [Erfgoed Alkmaar](https://www.erfgoedalkmaar.nl/monumenten/verhalen-over-het-kerkje-van-markenbinnen/) · [Schuine bronbeelden](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Markenbinnen)

## Schattingen en print

De dieptes, de precieze breedtes van de veertien steunberen, de torenlijsten en de profielen van de nissen zijn geschat uit de foto’s. De galmvelden zijn verdiept met een gesloten achterwand om de ranke toren op 1:1000 als één volume printbaar te houden. Haan, ankers, wijzers en glasroeden vallen onder het schaalminimum. [Straatfront en toren](https://www.erfgoedalkmaar.nl/wp-content/uploads/sites/3/2021/03/20201230_kerkenvisieAlkmaartussenrapportage-web-DEF.pdf#page=65) · [Koor en noordgevel](https://commons.wikimedia.org/wiki/File:Noordoostgevel_-_Markenbinnen_-_20150850_-_RCE.jpg)

De generator levert één gesloten volume op met 1.470 driehoeken. De STL meet 17,3 × 12,2 × 16,6 mm op 1:1000. De controle op steile ondersnijdingen slaagt. Vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en bronfoto’s.

```sh
node scripts/generate-hervormde-kerk-markenbinnen.mjs
```

[Controlekaart](http://localhost:3000/kaart/52.53053/4.78217/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.53053/4.78217/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
