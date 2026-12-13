# Wereldmuseum (Leiden)

Het model omvat alleen BAG-pand `NL.IMBAG.Pand.0546100000044109` uit 1870. De museumnaam is afgeleid uit de locatie, de plattegrond en de opgegeven categorie. In de BAG staat de gebruiksaanduiding bijeenkomstfunctie.

## Bestanden en generatie

- [Catalogus en plaatsing](pand-0546100000044109.json)
- [GLB op ware grootte in meters, Y omhoog](pand-0546100000044109.glb)
- [Binaire STL in millimeters, Z omhoog, schaal 1:1000](pand-0546100000044109-1-1000.stl)
- [Generator met vaste meetgegevens](../../scripts/generate-pand-0546100000044109.mjs)

Voer vanuit de hoofdmap beide opdrachten uit voor de catalogus en de onafhankelijke kopie.

```sh
node scripts/generate-pand-0546100000044109.mjs
node scripts/generate-pand-0546100000044109.mjs --out reproduce
```

## Ligging en maatvoering

De oorsprong op RD (93099,03 m, 464284,79 m) ligt in de middenvleugel, iets ten zuiden van de lichtkap. De lokale X-as volgt de goot van de lange noordgevel ongeveer 12,59° noordelijk van oost. De Y-as staat er linksom haaks op. De richtingen hieronder zijn lokaal. De voet volgt de BAG-ring met beide open hoven, inspringingen, lage uitbouwen en de veelhoekige zuidwesthoek.

Zes meetpunten aan de noord- en oostzijde liggen op circa 1,43–1,54 m NAP in het AHN-terreinmodel. De laagste daarvan en de plaatsingscorrectie van −0,30 m geven een rekenbasis van 1,13 m NAP. De onderkant is vlak. Het omliggende terrein blijft intact.

| Onderdeel | Hoogte in m NAP | Vorm |
| --- | ---: | --- |
| Lange verbindingsvleugel | 14,84 / 17,07 / 19,92–20,06 | Goot, smal plat en flauwe bovenschilden |
| Westvleugel | 19,07–20,20 | Verspringende nokken, kilgoten en dwarsschilden |
| Middenvleugel | 19,95–20,04 | Gebroken schildkap met twee korte zijarmen en afgesneden hoeken |
| Oostvleugel | 18,91 / 19,51 | Hoog plat tussen hoekpaviljoen en dwarse eindkap |
| Noordportaal en westelijke aanbouw | 6,76 / 6,93 | Lage platte daken |
| Hoektorentje en lichtkap | 13,26 / 20,68 | Geschatte afwerking met afgeplatte top en verhoogde glasroeden |

## Detail en vereenvoudiging

De dakhellingen volgen dwarsprofielen van het AHN en de vlakken van 3D BAG. De luchtfoto geeft de plaats van de dakkapellen, de lichtkap en de dakopbouwen. Bij vergelijking met de grondcontour verschuiven de hoge kappen in de foto naar het noorden. De nokken zijn daarom geplaatst op basis van het hoogtemodel. De schuine vlakken zijn uit goot-, knik- en noklijnen opgebouwd.

De geleverde beelden bevatten geen schuine gevelaanzichten. De positie en aantallen van de gevelvensters, de boogvormen, de toegangspartijen en de verdiepinghoogten zijn interpretaties. De gevels hebben een plint met lage vensters, geprofileerde lijsten, hoekpilasters, getrapte kozijnen, bovenlichten en afzonderlijke vensterbanken. Deuren en doorgangen zijn blinde nissen met schuin gesloten bovenzijden. De brede luifel boven de noordelijke toegang is ingekort en aan de onderzijde schuin opgevuld. De functie van het veelhoekige hoektorentje als traptoren is een aanname.

Voor de print zijn de nokken tot minstens 0,94 m verbreed en zijn kleine pijpen samengenomen. De diagonalen van de vierkante lichtkap staan iets hoger voor het reliëf. Ondiepe details blijven verbonden met massieve gevels. Fijne raamroeden, goten, daknaden en losse leidingen zouden op deze schaal verdwijnen. De installatiegroepen op het erf, bomen, hekwerk en bijgebouwen vallen buiten de pandcontour. Het interieur is weggelaten voor een massieve print.

## Controle

- Eén GLB-node `building:Wereldmuseum Leiden`, één gesloten solid, `NoError`, genus 0 en 31.124 driehoeken. De STL meet circa 110,94 × 76,34 × 19,55 mm.
- Vier schuine GLB-aanzichten vergeleken met lokale weergaven van 3D BAG en het bovenaanzicht met de luchtfoto. De teruggeplaatste voet beslaat 3.529,71 m² en wijkt minder dan 1 mm in RD af van de BAG-ring.
- Voor 12.718 AHN-cellen waar zowel dak als DSM minstens 15 m NAP bereiken, bedraagt de mediane absolute hoogteafwijking 0,12 m. Bij 90% is die maximaal 0,35 m. De grotere afwijkingen zitten onder meer bij kapellen en dakranden.
- De teruggelezen STL heeft per rand twee tegengesteld gerichte driehoeken, geen nuloppervlakken en dezelfde driehoeken als de GLB na asomzetting. De grootste overhang boven de voet is 41,24° of minder ten opzichte van verticaal.
- Digitaal gesneden op 196 niveaus met een stap van 0,10 mm. Alle doorsneden sluiten. Geen afzonderlijke contour is in X of Y smaller dan 0,9 mm. Er is geen fysieke proefprint gemaakt.
- De GLB, JSON en STL in beide uitvoermappen hebben per bestand dezelfde SHA-256-hash.

## Gebruikte bronnen

Alle verwijzingen komen uit het meegeleverde `bronnen.json`. De generator gebruikt alleen vaste gegevens en werkt offline.

- [BAG via PDOK, Kadaster](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=92999.03,464184.79,93199.03,464384.79,EPSG:28992) voor de RD-contour, het bouwjaar en de pandcode.
- [AHN DTM 0,5 m via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=400&HEIGHT=400) voor de maaiveldpunten.
- [AHN DSM 0,5 m via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=400&HEIGHT=400) voor de dwarsprofielen, kapellen en dakhoogten.
- [PDOK Actueel ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=92999.03,464184.79,93199.03,464384.79&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor het dakplan en de zichtbare opbouwen.
- [3D BAG, 3DGI en TU Delft, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000044109) voor de LoD2.2-dakvlakken en de vergelijking van de bouwmassa.
