# Dorpskerk (Nieuwegein)

De Dorpskerk aan Dorpsstraat 53 in Vreeswijk is rijksmonument 30429. De herbouw van de kerk begon in 1682 en de Hervormde Gemeente nam haar in 1683 in gebruik. Vier vrijwel gelijke armen vormen een Grieks kruis onder schilddaken. Boven de viering staat een achtkante dakruiter.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [134884, 446207], met de lokale x-as 15,6° rechtsom vanaf RD-oost. Het model vervangt BAG-pand `NL.IMBAG.Pand.0356100000072101`. De BAG-contour uit 3D BAG beslaat 311,55 m².
- Het AHN5-maaiveld rond de kerk ligt op mediaan +5,44 m NAP. De JSON bevat grondmeetpunten buiten de kerkvoet. De modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 22,5 × 22,2 × 25,4 mm op 1:1000. Genereer de bestanden opnieuw met `node scripts/generate-dorpskerk-nieuwegein.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- De kruisarmen zijn twee overlappende volumes onder de gemeten dakvlakken. De nokken liggen rond +19,45 m NAP. Aan de zuidoostkant staat een lage aanbouw met lessenaarsdak. Acht diagonale steunberen volgen de BAG-contour en de naar buiten verbredende profielen op de foto's.
- De spits van de centrale dakruiter is op +30,10 m NAP gemodelleerd. De hoogste rastercel in AHN5 meet +30,43 m NAP. Foto's hielpen de overgang van de houten achtkant naar de spits te bepalen. De bijbehorende diameters, basis van de spits en galmgatdieptes zijn benaderd.
- Steunbeerprofielen, portalen, vensterdieptes en boogvormen zijn op basis van foto's vereenvoudigd. De windwijzer, roedeverdeling, goten en losse terreininrichting zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast gevelbeelden gelegd. De controle laat de symmetrische schilddaken, steunberen, het lage bijgebouw en de volledige dakruiter zien. PDOK toont op de plek van de dakruiter een korte onregelmatige uitstulping. De generator gaf `NoError`, één verbonden volume, genus 0 en 1.080 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.00387/5.09425/200/1x1/0)

## Bronnen

- [Rijksmonument 30429](https://monumentenregister.cultureelerfgoed.nl/monumenten/30429)
- [Hervormde Gemeente Vreeswijk over de geschiedenis van de Dorpskerk](https://www.hervormdvreeswijk.nl/geschiedenis/)
- [Gevelbeelden van Vreeswijk en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Vreeswijk))
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0356100000072101) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
