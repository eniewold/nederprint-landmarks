# Jaarbeurshallen (Utrecht)

Het model omvat het aaneengesloten hallencomplex van BAG-pand `NL.IMBAG.Pand.0344100000021405`. De ligging, de omvang, de bijeenkomstfunctie en de halvormen wijzen op de Utrechtse Jaarbeurs. De naam is een duiding van die gegevens. De cataloguscategorie is `architectuur`. Alleen dit pand wordt vervangen. Het terrein en de andere panden blijven staan.

## Bestanden en reproductie

- [Catalogus en plaatsing](pand-0344100000021405.json)
- [GLB in meters, Y omhoog](pand-0344100000021405.glb)
- [Binaire STL op 1:1000, millimeters, Z omhoog](pand-0344100000021405-1-1000.stl)
- [Generator](../../scripts/generate-pand-0344100000021405.mjs) met vaste meetwaarden, BAG-ringen en de functies uit `efteling-kit.mjs`

Voer beide opdrachten uit in de hoofdmap van het project.

```sh
node scripts/generate-pand-0344100000021405.mjs
node scripts/generate-pand-0344100000021405.mjs --out reproduce
```

De drie gegenereerde bestanden zijn in beide uitvoermappen byte voor byte gelijk. Deze toelichting hoort alleen bij de catalogusmap.

## Plaats en maat

De oorsprong ligt bij de overgang van de centrale hal naar de lage galerij, op RD (135540,80 m, 455170,91 m) in EPSG:28992. X volgt de langsgevels naar het zuidoosten, 40,30° met de klok mee uit het oosten. Y wijst naar het noordoosten. De rij van zes dakopbouwen op het lage dak bevestigt deze richting. De BAG-contour meet in dit stelsel circa 499,49 bij 247,59 m.

De referentie voor de hoogtes is 2,05 m boven NAP. De mediaan van de geldige DTM-cellen in de uitsnede is 2,05 m en de 3D BAG geeft 2,046 m voor het maaiveld. Acht bemonsteringspunten in de hoven en langs de zuidwestgevel bepalen de terreinaansluiting. De kaart laat het model 0,30 m in het terrein zakken. De losse print heeft een vlakke onderzijde op nul.

## Gemeten vormen en interpretatie

De BAG bevat de hele omtrek. De luchtfoto en beide AHN-rasters beslaan alleen een centraal vierkant van 200 bij 200 m in RD. De 3D BAG meldt `lod11_fallback`. Ook de geometrie met label 2.2 heeft één dakpeil van 15,168 m boven NAP. De hoogteverschillen in dit model volgen dwarsprofielen uit het DSM van 0,5 m en de dakindeling op de luchtfoto. Alle hoogtes hieronder zijn ten opzichte van het maaiveld.

| Bouwdeel | Maat en uitwerking |
| --- | --- |
| Centrale hal | Het dak loopt van circa 12,52 naar 12,86 m. De gebogen lichtkap van circa 21,6 bij 27,3 m heeft een kruin op 15,11 m, dwarse roeden en een L-vormig kanaal ernaast. De gevel aan de smalle hof springt boven een lagere strook terug. |
| Lage hal en galerij | De lage hal heeft een flauwe nok op 8,99 m met zes dakopbouwen op circa 14,36 m afstand. De galerij ernaast heeft twee rijen van drie lichtkoepels. Achter de galerij staat een opbouw met vier afgeschuinde kanten. |
| Noordoostzijde | Op het veld van 14,04 m zijn vier evenwijdige zadeldaklichten meetbaar, met nokken rond 17,09 m en 10 m tussen de assen. Dit patroon is doorgetrokken tot vijftien kappen. Het aantal en de lengte buiten beeld zijn geschat. |
| Zuidoostzijde | De eerste brede kap ligt op de as van twee stijlen in de BAG. Vier paren aan de buitenzijde geven een ritme van 28 m. De modelnokken volgen het flauwe afschot van het hoofddak tot 16,30 m. De symmetrie en de drie verdere kappen zijn aannames. |
| Westelijke uiteinden | In de rand van het DSM zijn een dwarskap, een hoge rand, een diepe voeg en het begin van een tweede dak zichtbaar. De tien dwarskappen, de helling van het aangrenzende dak, de koppen en de plaats van de buitenste installaties zijn geschat. |
| Hoven en entrees | De lange laadplaats, de westelijke binnenplaats, de kleine driehoekige hof en de schuine verbinding volgen de BAG. Twee halfronde uitbouwen aan de zuidwestgevel zijn als entree met radiale kozijnen uitgewerkt. De kleinere ronde uitbouw aan de driehoekige hof is afzonderlijk gemodelleerd. |

## Benaderingen en weggelaten onderdelen

- De meegeleverde bronnen bevatten geen schuine gevelbeelden. De indeling in glaspuien met bovenlichten, stijlen, dubbele deuren, luifels en laadpoorten is een ontwerpinterpretatie. De aantallen deuren, de functie van de ronde uitbouwen en de kozijnmaten zijn niet fotografisch bevestigd. Er is geen afzonderlijke hoge toren uit de gegevens af te leiden.
- Doorgangen onder vlakke daken zijn aan de gevel als blinde nissen van 0,32 tot 0,40 m diep aangegeven. Interieurs, vrijhangende plafonds en open overspanningen vervallen om zonder steunmateriaal te kunnen printen. De hoven blijven over hun volle hoogte open.
- De nokken hebben bovenaan ten minste 0,98 m breedte. Smalle portaalvinnen en ronde stijlen zijn verbreed. Rechte stukken en ronde bogen van de BAG zijn vereenvoudigd. Een driehoekig registratiegaatje van circa 0,013 m² en een spleet van circa 0,10 m zijn dichtgezet.
- Kleine ontluchtingen zijn gegroepeerd. Daknaden, losse leidingen, de precieze opbouw van installaties en zeer dunne glasroeden zijn op deze schaal niet betrouwbaar te onderscheiden. Voertuigen, bomen en vrijstaande bijgebouwen op de laadplaatsen horen niet bij dit pand.

## Controle

- De GLB is vanuit vier schuine richtingen vergeleken met de meegeleverde 3D BAG. De lichtkap en de hoeken van de grote laadplaats zijn ook in de luchtfoto gecontroleerd. Teruggerekend naar RD overlapt de voet circa 95.000,3 m² van de 95.005,8 m² BAG-oppervlakte. Gevelreliëf en verbrede stijlen voegen circa 81,2 m² buiten die omtrek toe.
- Voor 127.608 geldige DSM-cellen boven de modelprojectie is de bovenkant van de GLB met het DSM vergeleken. Bij 95,8% is het absolute verschil ten hoogste 1 m. Dit cijfer geldt alleen voor de uitsnede die ook voor de modellering is gebruikt.
- Eén node `building:Jaarbeurshallen`, één gesloten volume, status `NoError`, genus 3 en 25.840 driehoeken. GLB en STL hebben dezelfde driehoeken. Elke STL-rand komt tweemaal voor met tegengestelde richting. Er zijn geen driehoeken zonder oppervlakte.
- De STL meet **501,2 × 249,5 × 17,1 mm**. Houd op de bouwplaat extra ruimte vrij voor de rand. De vlaknormalen geven geen overhang boven 45° buiten het grondvlak. De STL is opnieuw ingelezen en geometrisch gesneden in 86 doorsneden op 0,20 mm afstand. Elke volgende doorsnede valt binnen de vorige met 0,20 mm uitbreiding. De profielcontrole op 0,90 mm breedte leidde tot de afgeplatte nokken. Er is geen fysieke proefprint gemaakt.

## Bronnen

Uitsluitend de vijf meegeleverde bestanden met de URL’s uit `bronnen.json` zijn gebruikt. De generator raadpleegt geen netwerkdiensten.

- [Kadaster via PDOK, BAG-panden](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=135440.8,455070.91,135640.8,455270.91,EPSG:28992) voor de RD-contouren, de pandidentificatie en de gebruiksfunctie.
- [PDOK, luchtfoto Actueel ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor de zichtbare dakindeling en de hoven. De meegeleverde uitsnede heeft 0,16 m per pixel.
- [AHN via PDOK, DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=400&HEIGHT=400) voor het maaiveld.
- [AHN via PDOK, DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=400&HEIGHT=400) voor dakprofielen, aansluitingen en installaties.
- [3D BAG, CityJSON van dit pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000021405) voor de referentiehoogtes en de vergelijking met het vlakke blokmodel.
