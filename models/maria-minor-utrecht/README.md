# Maria Minor (Utrecht)

Maria Minor aan Achter Clarenburg 6–6A is de voormalige oudkatholieke kerk die uit de schuilkerk in het huis Clarenburch voortkwam. De huidige zaalkerk en haar neogotische portaal dateren grotendeels uit 1860–1863. Het gebouw is onderdeel van rijksmonument 36061 en huisvest tegenwoordig Café Olivier. De voormalige pastorie op nummer 4 is als afzonderlijk BAG-pand herkenbaar en blijft op de kaart als PDOK-gebouw aanwezig.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [136390, 455849], met de lengteas 23,00° linksom vanaf RD-oost en BAG-pand `NL.IMBAG.Pand.0344100000025433`. De contour uit 3D BAG beslaat 497,58 m².
- De AHN5-meting bij de straatgevel begint op +3,85 m NAP. Het hof bij de achtergevel ligt plaatselijk lager, rond +3,34 m NAP. De grondpunten liggen bij de straatgevel. De modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 31,8 × 23,4 × 17,3 mm op 1:1000. Genereer de bestanden opnieuw met `node scripts/generate-maria-minor-utrecht.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- De hoge zaal heeft een langsgerichte kap met schildvlak aan de geknikte straatgevel. De nok bereikt +20,39 m NAP. Meerdere AHN5-cellen langs de nok liggen rond +20,3 m NAP. Een geïsoleerde retour aan de hofzijde van +22,19 m NAP heeft geen vergelijkbare hoogte in AHN4 en is buiten de dakvorm gehouden.
- De hofaanbouwen, het ingangsgedeelte en de verbindingsdelen volgen afzonderlijke dakvlakken. De precieze knikken en aansluitingen van de lagere daken zijn vereenvoudigd.
- Aan de straat zijn de vier traveeën, het spitsboogportaal en -venster en de uitkragende gevellijsten uit huidige en historische foto's afgeleid. De reeks rondboogvensters in de noordelijke zijgevel is gebaseerd op RCE-opnamen uit de periode waarin die wand vrij lag. De dieptes, profilering en raamverdeling zijn benaderd. Raamroeden, teksten, terrasmeubilair en onbekende openingen in het hof zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast gevelbeelden en de luchtfoto gelegd. De controle toont het hoge schildvlak, de knik bij het portaal, de vier traveeën en de lagere hofaanbouwen binnen de eigen BAG-contour. De generator gaf `NoError`, één verbonden volume, genus 0 en 786 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.09059/5.11566/200/1x1/0)

## Bronnen

- [Rijksmonument 36061](https://monumentenregister.cultureelerfgoed.nl/monumenten/36061)
- [Utrecht. De huizen binnen de singels — Achter Clarenburg](https://www.dbnl.org/tekst/dolf001utre02_01/dolf001utre02_01_0005.php)
- [Gevelbeelden en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Maria_Minor)
- [3D BAG van de kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000025433), [3D BAG van nummer 4](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000158473) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
