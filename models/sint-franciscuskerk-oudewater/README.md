# Sint-Franciscuskerk (Oudewater)

De Sint-Franciscuskerk aan de Kapellestraat is rijksmonument 517464. Evert Margry ontwierp deze driebeukige neogotische kruiskerk, die in 1882 in gebruik werd genomen. De westtoren met ingesnoerde spits markeert de straatzijde. Het oostelijke uiteinde bestaat uit een vijfzijdig koor, polygone zijkapellen en de lage aanbouwen rond sacristie en consistorie.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [119739, 448278] met de lengteas 29,22° linksom vanaf RD-oost. Het model vervangt BAG-pand `NL.IMBAG.Pand.0589100000254963`. De contour uit 3D BAG beslaat circa 1.330,00 m².
- Het AHN5-maaiveld rond de kerk ligt op mediaan +1,20 m NAP. De grondpunten liggen rond het gebouw, de modelvoet reikt 0,86 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 57,6 × 34,0 × 59,5 mm op 1:1000. Genereer alle bestanden opnieuw met `node scripts/generate-sint-franciscuskerk-oudewater.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- Middenschip, zijbeuken, beide transepten, het koor met zijkapellen en de aangebouwde volumes volgen afzonderlijke dakvlakken uit 3D BAG. De hoofdnok ligt rond +21,43 m NAP. De diagonaal geplaatste steunberen en de spitsboogvensters volgen de voetafdruk en gevelbeelden.
- De hoofdspits reikt tot +59,86 m NAP. De hoogste rasterretour in AHN5 meet +59,229 m NAP. De contour van de achtkante spits en de insnoering zijn uit de hoogtes en foto's benaderd. De vier zadeldaken met wijzerplaten zijn afzonderlijk gevormd en versmolten met de spits.
- De vieringruiter en noordoostelijke traptoren zijn gemodelleerd tot +30,92 respectievelijk +25,33 m NAP. Hun doorsneden en overgangen zijn geschat uit de gecombineerde AHN4- en AHN5-metingen en gevelbeelden. De profielen van de nissen, het westportaal, de roos en de galmgaten zijn vereenvoudigd. Maassnijwerk, balustrades, kleine dakkapellen, beelden en metalen topwerk zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast schuine gevelbeelden gelegd. De controle laat de kerkvoet, de lagere zijbeuken, de dwarskap, het vijfzijdige koor, de vieringruiter en de ingesnoerde hoofdspits zien. De PDOK-reconstructie laat een stuk van de hoofdspits en de top van de vieringruiter weg. De generator gaf `NoError`, één verbonden volume, genus 0 en 3.236 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.02174/4.87348/200/1x1/0)

## Bronnen

- [Rijksmonument 517464](https://monumentenregister.cultureelerfgoed.nl/monumenten/517464)
- [Parochie Pax Christi](https://parochiepaxchristi.nl/wie-wij-zijn/onze-geloofsgemeenschappen/st-franciscus/)
- [Schuine gevelbeelden en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Sint-Franciscuskerk_(Oudewater))
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0589100000254963) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
