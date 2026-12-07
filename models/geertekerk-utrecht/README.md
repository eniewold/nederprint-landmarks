# Geertekerk (Utrecht)

De Geertekerk aan Geertekerkhof 23 is rijksmonument 36108. De bakstenen Geertetoren dateert uit het einde van de dertiende eeuw. Het koor, dwarsschip, de zijbeuken en de portalen kwamen in latere bouwfasen tot stand. De remonstrantse gemeente liet de kerk in de jaren vijftig restaureren. Het BAG-jaar 1900 is de geregistreerde waarde.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [136738, 455184], met de lengteas 4,90° linksom vanaf RD-oost en BAG-pand `NL.IMBAG.Pand.0344100000060298`. De BAG-contour uit 3D BAG beslaat 1.033,39 m².
- Het AHN5-maaiveld rond de kerk ligt op mediaan +3,36 m NAP. De grondpunten liggen rond het gebouw, de modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 50,4 × 31,7 × 39,4 mm op 1:1000. Genereer de bestanden opnieuw met `node scripts/generate-geertekerk-utrecht.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- De drie parallelle zadeldaken, de dwarskap, het driezijdige koor, de voormalige sacristie, het lage bouwdeel bij de toren en beide zijportalen volgen verschillende dakvlakken. Het schip en koor hebben nokken rond +19,1 m NAP. De beide zijbeuken zijn ongeveer 4 m lager op de nok.
- De torenkroonlijst ligt rond +26,7 m NAP. De hoofdspits reikt tot +42,07 m NAP en de vieringruiter tot +27,93 m NAP. De hoogste rasterretouren bedragen respectievelijk +41,609 m NAP in AHN5 en +27,69 m NAP in AHN4. De bovenste dakpunten, de afschuiningen en de doorsnede van de vieringruiter zijn benaderd met behulp van de foto's.
- De spitsbogen, ondiepe dubbele nissen van de westgevel, galmgaten, wijzerplaten en portaalprofielen zijn vereenvoudigd. Maassnijwerk, fijne baksteenfriezen, raamroeden en metalen topwerk zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast overeenkomstige gevelbeelden gelegd. De controle toont de drie parallelle kappen, de inspringende koorvoet, beide zijportalen, de volledige westspits en de vieringruiter. De PDOK-reconstructie eindigt boven de Geertetoren in een onvolledig dakfragment. De generator gaf `NoError`, één verbonden volume, genus 0 en 2.116 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.08462/5.12076/200/1x1/0)

## Bronnen

- [Rijksmonument 36108](https://monumentenregister.cultureelerfgoed.nl/monumenten/36108)
- [Erfgoed Utrecht over de Geertetoren](https://erfgoed.utrecht.nl/verhalen/geertetoren)
- [Schuine gevelbeelden en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Geertekerk)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000060298) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
