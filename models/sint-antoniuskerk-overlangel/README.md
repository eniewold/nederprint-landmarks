# Sint-Antoniuskerk (Overlangel)

De kerk aan Kerkstraat 20 is gewijd aan Antonius Abt en gebouwd in 1854–1855 naar ontwerp van W.J. van Vogelpoel. Het is rijksmonument 32401. De parochie begon in 2026 met het verkennen van een nieuwe bestemming voor het gebouw.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (174738, 420792). De lokale X-as loopt van het koor naar het front aan de Kerkstraat, 70,31° tegen de klok in vanaf RD-oost.
- De binaire STL meet 34,29 × 14,93 × 28,22 mm op schaal 1:1000.

De kerk en de smalle verbinding tot aan de pandgrens vervangen BAG-pand `0828100001484073`. De pastorie aan Kerkstraat 18 ligt binnen een andere BAG-contour. Negen AHN-grondmonsters liggen langs en rondom de kerk, op ongeveer NAP +7,85 tot +8,32 m. Het model heeft een lokale referentie van NAP +7,85 m, een vlakke voet 0,55 m daaronder en een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-sint-antoniuskerk-overlangel.mjs`.

## Bouwvorm en maten

De eenbeukige vroegneogotische kerk heeft een zadeldak, een veelhoekig koor, spitsboogvensters en steunberen. De vierkante torenschacht heeft een spitsboogportaal, uurwerknissen en vier kleine pinakels om de achtkante lantaarn. De gietijzeren spits is op deze schaal uitgewerkt als een slanke achtkante kern met blinde uitsparingen bij de voet. De lange lage aanbouw blijft onderdeel van het model tot de BAG-grens.

De gebruikte LoD2.2-voetafdruk beslaat 347,58 m². De nok van het schip ligt rond NAP +23,09 m. De LoD2.2-reconstructie kapt de lantaarn rond +27,9 m af. De hoogste AHN-cel van de spits ligt rond +35,52 m. De vorm van de overgang naar de achtkant, de hoogten van lantaarn en pinakels, de nissen en de dikte van de spits zijn uit foto's en hoogtebeelden geschat. Het open gietijzeren maaswerk en de fijne bekroning met scheepje, kruis en haan zijn vanwege de schaal weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 2428 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Rijksmonumentenregister 32401](https://monumentenregister.cultureelerfgoed.nl/monumenten/32401), [BHIC](https://www.bhic.nl/ontdekken/verhalen/zeldzame-spits) en [Parochie H. Johannes de Doper](https://heiligejohannesdedoper.nl/nieuws-algemeen/start-herbestemming-kerken-in-reek-overlangel-en-deursen/) voor identiteit, bouwgeschiedenis en het herbestemmingstraject.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001484073), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0) voor de contour, oriëntatie en hoogten.
- [Gevelbeelden op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint_Anthonius_Kerk,_Overlangel) en [detail van de torenspits](https://commons.wikimedia.org/wiki/File:Antonius_Abt_kerk_Overlangel_torenspits.jpg) voor de geleding en bekroning.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.77545/5.67319/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2428 driehoeken zonder steungroepen.
