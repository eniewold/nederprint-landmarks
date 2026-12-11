# DAM3 (Royal Dam Centre), Amsterdam

Het complex aan Dam 3–7 ligt tussen de Bijenkorf en Hotel Krasnapolsky.
Het model volgt de transformatie van het voormalige Verwelius-kantoor
door Dam & Partners, voltooid in 2019. Het omvat de twee BAG-panden
`NL.IMBAG.Pand.0363100012168116` en `NL.IMBAG.Pand.0363100012179183`.

## Bestanden en plaatsing

- `dam3-amsterdam.glb` bevat één gesloten gebouwonderdeel in meters
  met Y omhoog.
- `dam3-amsterdam.json` plaatst het begin van de voorgevel bij de
  Bijenkorf op RD `[121407.589, 487367.057]`. +X volgt de Dam richting
  Warmoesstraat en +Y wijst naar de achtergevel. Z = 0 ligt circa op
  NAP +2,02 m. Vier terreinmonsterpunten op de Dam liggen tussen
  44,86 en 44,96 m ellipsoïdische hoogte.
- `dam3-amsterdam-1-1000.stl` is de losse print in millimeters, circa
  44,6 × 18,6 × 36,7 mm, met de voet op Z = 0.

Genereer de bestanden met `node scripts/generate-dam3-amsterdam.mjs`.

## Geometrie

De BAG- en BGT-contouren bepalen de rooilijnen en de aansluiting
van de beide panddelen. De luchtfoto, het 0,5 m AHN-DSM en 3D BAG
geven de dakhoogtes en de ligging van de terugliggende volumes.

- **Damzijde.** Een brede plint met hoge entree, drie geprononceerde
  erkers, smalle staande vensters en de verticale insnijding.
- **Kroon.** Twee terugliggende dakverdiepingen en een doorlopend
  terras vóór de bovenste verdieping.
- **Warmoesstraat en achterzijde.** De gevels volgen de uitgemeten
  knikken. De raamverdeling buiten de hoofdgevel is schematisch.

Glas, natuursteen en kozijnen zijn als vormverschillen in één
printvolume weergegeven. Terrashekjes, zonwering en belettering zijn
op schaal 1:1000 weggelaten.

## Controle

- Eén gesloten manifold met 6.182 driehoeken. Het model heeft geen
  vrijliggende neerwaartse vlakken voorbij de 45-gradengrens.
- Op 2.161 geldige AHN-monsterpunten binnen de BAG-contour is de
  mediane absolute hoogteafwijking 0,23 m. Circa 80% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast de PDOK-panden bekeken. De
  plaatsingstest controleert beide BAG-nummers, de opbouwhoogte
  en het vrije terras vóór de bovenste verdieping.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Dam & Partners, DAM3](https://damenpartners.com/projecten/dam-3/)
- [Amsterdam op de kaart, Dam 3–7](https://amsterdamopdekaart.nl/1850-1940/Dam/3-7)
- [Wikimedia Commons, Dam 5–7](https://commons.wikimedia.org/wiki/Category:Dam_5-7,_Amsterdam)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, 0363100012168116](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168116)
  en [3D BAG, 0363100012179183](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179183)
