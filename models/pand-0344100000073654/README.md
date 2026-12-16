# Voorgebouw gevangenis Wolvenplein (Utrecht)

Het voorgebouw uit 1853 staat met de entree naar het zuidwesten. Twee
vooruitspringende vleugels flankeren een terugliggende middengevel. De
langskap aan de straatkant snijdt in de twee schilddaken. Daarachter ligt
tussen de vleugels een lager, vrijwel vlak dak.

## Bestanden en plaatsing

- [GLB](pand-0344100000073654.glb) in meters, Y omhoog, met één node
  `building:Voorgebouw Wolvenplein`.
- [Catalogus](pand-0344100000073654.json) met de RD-plaatsing, maten en bron-URL's.
  De categorie is `monument` vanwege het historische gevangenisgebouw.
- [STL](pand-0344100000073654-1-1000.stl) op 1:1000, in millimeters, Z omhoog.
  Print vlak op de bestaande onderkant. De buitenmaten zijn
  24,79 × 12,13 × 10,19 mm, inclusief lijsten en inbedding.

De actuele BAG geeft voor `NL.IMBAG.Pand.0344100000073654` alleen dit
voorgebouw, met status *Verbouwing pand*. Het meegeleverde 3D BAG-object
onder hetzelfde nummer beslaat nog vrijwel het hele complex. Het model
volgt de actuele BAG-polygoon van 263,86 m². Alleen dit pand wordt
vervangen. Het opgegeven zoekpunt ligt buiten die polygoon.

De oorsprong is het gemiddelde van de vier buitenhoeken, op RD
(137063,25575 m, 456561,69375 m). +X loopt langs de achtergevel naar het
zuidoosten, +Y naar het noordoosten. De vijf meetpunten vóór de gevel
liggen volgens het AHN-DTM op 3,98 tot 4,01 m NAP. Bij een straatpeil van
3,99 m NAP en een inbedding van 0,24 m komt de vlakke printvoet op
3,75 m NAP. De lagere maaiveldwaarde van het gehele 3D BAG-complex is
hier niet representatief.

## Geometrie en interpretatie

| Onderdeel | Maat of hoogte | Onderbouwing |
| --- | --- | --- |
| Achtergevel en vleugeldiepte | 24,11 m en maximaal 11,48 m | BAG-hoekpunten |
| Middengevel | circa 12,13 m breed en 0,97 m terug | Beide sprongen in de BAG |
| Goten en nok aan de straat | circa 11,38 en 13,06 m NAP | LoD2.2 en AHN-DSM |
| Noordwestelijke en zuidoostelijke nok | 13,08 en 13,11 m NAP | Twee afzonderlijke schilddaken met korte eindvlakken |
| Plat middendak achter | circa 10,77 m NAP | Afloop van 2,2 cm per meter |
| Dwarskappen aan de zijkanten | circa 13,01 m NAP | Verhogingen in beide DSM-profielen en op de luchtfoto |

De dakvlakken zijn geconstrueerd uit hellingen en noklijnen. De
kilgoten volgen uit hun snijlijnen. Op de buitenste dakhellingen staan
twee brede dakkapellen met een ondiepe nis. De 3D BAG geeft vooral de
noordwestelijke verhoging weer. Het DSM laat die aan beide zijden zien.
Twee lichte of donkere plekken op de binnenhellingen zijn als verdikte
daklichten uitgevoerd. Drie kleine pieken van circa 13,3 m NAP zijn
geïnterpreteerd als korte schoorstenen. Ze zijn voor de print verbreed
tot minimaal 0,92 m en verhoogd tot 13,91–13,94 m NAP.

Er waren geen schuine gevelfoto's beschikbaar. Het aantal vensters,
de kozijnverdeling, de boog van de ingang en de lijsten zijn
ontwerpbenaderingen. Aan de straat hebben de vleugels elk twee
vensterassen. Boven de poort staan vijf vensters. De onderste vensters
hebben gebogen bovendorpels, de bovenste rechte. De zijgevels hebben
elk drie assen. Aan de achterzijde blijft de ondergevel dicht tot aan
de aansluiting van de lagere gang op circa 7,7 m NAP.

## Vereenvoudigd en weggelaten

De poort is een blinde boognis met twee deurvelden, aanzetstenen en een
sluitsteen. Zo blijft de toegang herkenbaar zonder vrijhangend plafond.
De vensters hebben een getrapte negge tot 0,39 m diep. Kalven, dorpels
en lijsten zijn ondiep reliëf in de massieve wand. Het fijnste reliëf
kan bij het printen vervagen. Afzonderlijke roeden, tralies, goten en
kleine dakdoorvoeren zijn te fijn voor deze schaal. Er zijn geen
aanwijzingen voor een toren binnen deze contour.

De achterste dakschilden zijn bij de huidige pandgrens met een korte
dakrand beëindigd. De aangrenzende gang, cellenvleugels, overige
gebouwen, buitenmuren en het verhoogde straatwerk bij de entree vallen
buiten de voetafdruk. Het model bevat geen interieur of terrein.

## Controle

- De geëxporteerde voet is in RD over de luchtfoto en de BAG gelegd.
  Alle BAG-hoekpunten liggen binnen 0,001 m van de voetrand. De lichte
  verschuiving van hoge dakranden op de foto is niet op de voet toegepast.
- De GLB is vanuit vier schuine richtingen vergeleken met de lokaal
  uitgesneden LoD2.2-dakvlakken. Op 845 DSM-celcentra op minimaal 0,75 m
  binnen de gevel bedraagt het gemiddelde absolute hoogteverschil 0,061 m
  met het AHN en 0,064 m met de 3D BAG. Het grootste verschil met het AHN
  is 0,98 m bij de vergrote nokopbouwen.
- GLB en STL hebben dezelfde 4.214 driehoeken na asomzetting.
  Eén gesloten volume, `NoError`, genus 0, geen driehoeken zonder
  oppervlak en twee tegengesteld gerichte zijden per rand.
- De grootste overhang boven de voet is 40,22° uit het lood.
  De STL is digitaal gesneden met manifold-3d op 0,10 en 0,20 mm.
  Elke doorsnede wordt door de vorige laag ondersteund binnen 45°.
  In beide proeven bleef in elk afzonderlijk laagdeel ruimte voor een
  diameter van 0,9 mm. Er is geen fysieke proefprint gemaakt.

## Reproductie

De [generator](../../scripts/generate-pand-0344100000073654.mjs) bevat de
invoer als constanten en gebruikt `writeLandmark` uit `efteling-kit.mjs`.
Voer in de hoofdmap beide opdrachten uit.

```sh
node scripts/generate-pand-0344100000073654.mjs
node scripts/generate-pand-0344100000073654.mjs --out reproduce
```

De GLB, JSON en STL in beide uitvoermappen zijn per bestand byte voor
byte gelijk. De README is afzonderlijk geschreven.

## Meegeleverde bronnen

- [Kadaster, BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136977.66,456474.22,137177.66,456674.22,EPSG:28992) voor contour, status en bouwjaar.
- [AHN-DSM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=400&HEIGHT=400) voor dakprofielen en lokale hoogteverschillen.
- [AHN-DTM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=400&HEIGHT=400) voor het straatpeil.
- [PDOK Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136977.66,456474.22,137177.66,456674.22&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) als beeldreferentie, 0,16 m per pixel in deze uitsnede.
- [3D BAG, 3DGI en TU Delft, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000073654) voor de LoD2.2-dakvlakken, opnieuw opgebouwd en begrensd op de actuele contour.
