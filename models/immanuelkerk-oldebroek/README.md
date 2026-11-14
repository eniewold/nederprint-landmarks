# Immanuëlkerk (Oldebroek)

De Immanuëlkerk staat aan de Zuiderzeestraatweg 93 in Oldebroek, op de hoek met de zijstraat ten westen van het gebouw. Het is een boerderij uit 1918 en een gemeentelijk monument. De Hersteld Hervormde Gemeente Oldebroek-'t Harde kocht de boerderij in 2009 en verbouwde haar met vrijwilligers tot kerk; de kerk is op 20 juni 2012 in gebruik genomen. De kerkzaal zit in de deel, entree, consistorie en vergaderruimten in het voorhuis (Reliwiki).

Het voorhuis staat met de voorgevel naar de Zuiderzeestraatweg. Het heeft een schilddak met twee schoorstenen op de nokeinden, een dakkapel boven de voordeur en een witte kroonlijst. Daarachter ligt een korte tussenzone met een flauwer dak en een hogere goot, en dan de lange deel onder een zadeldak met lage goten. De deel eindigt aan de parkeerplaats in een topgevel met de oude deeldeur, nu een glazen pui.

## Bestanden

- `immanuelkerk-oldebroek.glb`: één node `building:kerk`, meters, Y omhoog.
- `immanuelkerk-oldebroek.json`: catalogusitem.
- `immanuelkerk-oldebroek-1-1000.stl` en `immanuelkerk-oldebroek-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 189490,67, 495428,83 in de deel, op het maaiveld op NAP +2,85. Volgens het AHN is het maaiveld rond het gebouw vlak: NAP +2,80 tot 2,93. De catalogus heeft veertien `groundSamplePoints` op 0,7 m buiten de gevels en `groundOffsetMetres` -0,5.

De X-as loopt langs de nok van de deel van de voorgevel naar de achtergevel (zuidoost): -52,1 graden in RD. Dat is de richting van de lange BAG-gevels en van de nok in de 3D BAG. +Y wijst naar het noordoosten.

## Onderdelen

- **Voorhuis**: 8,3 bij 11,6 m.
  - Schilddak met de nok evenwijdig aan de voorgevel op NAP +10,8 (AHN 10,7 tot 10,8, 3D BAG 10,79 tot 10,82).
  - Voor- en achterschild 41,7 graden (3D BAG 0,89 en 0,88 per meter), zijschilden 60 graden (3D BAG 1,72 en 1,69). De nok loopt van 2,0 tot 9,6 m vanaf de zuidwestgevel.
  - Kroonlijst als overstek van 0,35 m op een kraag van 45 graden, goot op NAP +6,8.
  - Twee schoorstenen van 0,9 m op de nokeinden, tot NAP +11,45 (AHN-pieken 11,2 tot 11,3).
  - Dakkapel boven de voordeur: 1,8 m breed, goten op NAP +8,5 en een zadeldakje tot +9,3.
- **Tussenzone**: 4,5 m lang. Dezelfde nok als de deel, maar flauwere dakvlakken (AHN-fit 0,82 en 0,85 per meter), zodat de goot ongeveer 0,6 m hoger ligt (AHN NAP +6,2 op de gevellijn tegen 5,3 verderop). Waar de deel begint, staat daardoor een kleine trede in de goot.
- **Deel**: 18,2 m lang.
  - Zadeldak van 44 graden als planvergelijkingen uit het AHN (vlakfit 0,973 en 0,992 per meter, rms 0,14 tot 0,17), nok op NAP +10,88.
  - Lage goten: NAP +5,3 aan de zuidwestkant en +5,0 aan de noordoostkant op de gevellijn, met een overstek van 0,3 m op een kraag van 45 graden.
  - Topgevel naar het zuidoosten.
- **Vensters en deuren als blinde nissen** met een spitse top van 45 graden:
  - voorgevel: vier hoge vensters en de voordeur, plus het venster van de dakkapel;
  - zijgevels van het voorhuis: twee vensters per kant;
  - tussenzone: een deur per kant;
  - lange gevels van de deel: zeven kleine vensters per kant;
  - achtergevel: de deeldeur van 2,9 m, twee zijdeuren en een venster in de topgevel.

## Vervangen panden

Het model vervangt BAG-pand `0269100000001456` (1918), de hele boerderij. De buurpanden `0269100000001484` en `0269100000001532` liggen 3 tot 4 m van de noordoostgevel en raken het model niet.

## Geschat en weggelaten

**Geschat:**

- de diepte van het voorhuis (8,3 m): uit de symmetrie van het schilddak in het AHN en de 3D BAG en uit de foto's;
- de plaats en maten van vensters en deuren: afgemeten op de Commons-foto van 2023 en de Reliwiki-foto's van de voorgevel en de achtergevel;
- de noordoostgevels: aangenomen gelijk aan de zuidwestkant, want er is geen foto van die kant;
- de zeven vensters in elke lange gevel van de deel: op een steek van 2,5 m, het juiste aantal is op de foto niet te tellen;
- de hoogte van de schoorstenen: het AHN ziet ze op 0,5 m maar half.

**Weggelaten:**

- de windveren en het overstek van de topgevel: dunner dan 0,9 m, en het overstek zou een ondervlak flauwer dan 45 graden geven;
- de drie ronde venstertjes in de topgevel: ongeveer 0,6 m;
- de dakramen in de deel en de goten: minder dan 0,3 m reliëf;
- de luiken, de sierlijsten boven de vensters en de hagen rond het erf.

## Controle

- Eén gesloten solid (genus 0); de printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (32 naar 31 gebouwen). De voet ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,51, max 0,62).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Oldebroek,_Zuiderzeestraatweg_93_-_Hersteld_Hervormde_Kerk>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Oldebroek_GM_Zuiderzeestraatweg_93.jpg> (HenkvD, 2023)
- OpenStreetMap: <https://www.openstreetmap.org/way/282439478>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000001456>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
