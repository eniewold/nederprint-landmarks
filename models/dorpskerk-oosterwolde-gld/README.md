# Dorpskerk (Oosterwolde Gld)

De Dorpskerk staat aan de Groote Woldweg 26 in Oosterwolde, gemeente Oldebroek. Het is de kerk van de Hervormde gemeente Oosterwolde (PKN) en een gemeentelijk monument. De kerk verving de middeleeuwse kerk die in 1844 werd gesloopt. Volgens de gevelsteen legden de kerkmeesters de eerste steen op 16 april 1845.

De kerk begon als zaalkerk met een geveltoren met spits. Rond 1900 en 1920 is ze uitgebreid tot een kruiskerk met een rechtgesloten koor, en in 1996 kwam er aan de oostkant een zalencentrum bij (Reliwiki). Kerk, toren en zalencentrum zijn samen één BAG-pand.

## Bestanden

- `dorpskerk-oosterwolde-gld.glb`: één node `building:kerk`, meters, Y omhoog.
- `dorpskerk-oosterwolde-gld.json`: catalogusitem.
- `dorpskerk-oosterwolde-gld-1-1000.stl` en `dorpskerk-oosterwolde-gld-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt in de kruising op RD 189514,67, 497592,22, op het maaiveld op NAP +2,62. Volgens het AHN ligt het maaiveld rond de kerk op NAP +2,54 tot 2,78. De catalogus heeft vijftien `groundSamplePoints` op 0,7 m buiten de gevels en `groundOffsetMetres` -0,3.

De X-as loopt langs het schip van de westgevel naar het oosten: 10,98 graden linksom van RD-oost. Dat is de richting van de lange BAG-gevels; de nokken in het AHN en de 3D BAG lopen daar evenwijdig aan. +Y wijst naar het noorden.

## Onderdelen

- **Schip (1845)**: 17,3 bij 11,26 m.
  - Zadeldak van 43 graden (3D BAG 0,939 en 0,941 per meter), goten op NAP +9,36 en nok op NAP +14,65 (AHN 14,3 tot 14,6).
  - Het dak loopt door over de kruising tot de oostgevel van het dwarsschip. Daar eindigt het in een topgevel met een wolfseind (3D BAG-vlak van NAP +12,74 tot de nok).
  - Schoorsteen op het zuiderdakvlak bij de voorgevel, tot NAP +13,25 (AHN-piek 13,1).
  - Lisenen op de hoeken en tussen de vensters.
- **Geveltoren**: vierkant, 4,4 m, op de westgevel. De westzijde ligt in het vlak van de voorgevel (AHN-omhullende tot NAP +17,5).
  - Lijst als kraag van 45 graden tot NAP +17,55.
  - Leien spits: een vierkante, uitgezwenkte voet tot NAP +18,75, daarboven een achtkante naald tot NAP +31,3.
  - Luik op de westzijde van de naald.
  - Twee galmgaten per zijde in de west-, zuid- en noordgevel.
- **Dwarsschip** (rond 1900 en 1920): 7,4 bij 24,9 m.
  - Schilddak met de nok op NAP +12,70 (3D BAG 12,67 tot 12,72).
  - Lange vlakken van 49 graden, schilden van 60 graden; goten op NAP +8,5.
- **Koor**: afgeknot schilddak met een plat op NAP +8,8 (3D BAG en AHN). Het zuid- en noordvlak lopen onder 45 graden af, het oostvlak onder 61 graden, tot de goot op NAP +5,6.
- **Consistorie** ten noorden van het koor: zadeldak met de nok op NAP +8,36 en een topgevel naar het noorden.
- **Zalencentrum (1996)**: plat dak op NAP +5,6 over de rest van het pand, met een glazen entree aan de zuidkant (plat op NAP +4,9) en twee paviljoens onder een schilddak:
  - noordpaviljoen, nok op NAP +10,05;
  - zuidoostpaviljoen, nok op NAP +9,95.
- **Vensters, galmgaten en deuren als blinde nissen** met een spitse top van 45 graden:
  - voorgevel: twee hoge rondboogvensters, de deur met bovenlicht en een venster in de topgevel;
  - lange gevels van het schip: vier spitsboogvensters per kant;
  - dwarsschip: drie lancetten in elke kopgevel, drie lancetten en een deur in de westgevel van elke arm;
  - zalencentrum: lage vensters en de entreedeur.

## Vervangen panden

Het model vervangt BAG-pand `0269100000001493` (bouwjaar 1845 in de BAG): kerk, toren, koor en zalencentrum. De buurpanden liggen minstens 5 m van de gevels en raken het model niet: `0269100000001478` ten noorden van het schip, `0269100000001486` ten zuiden ervan.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de naald (NAP +31,3): het AHN ziet de punt tot NAP +30,5 op één pixel van 0,5 m;
- de knik van de uitgezwenkte voet en de breedte van de naald: uit de DSM-omhullende per hoogte en de foto's van 1970 en 2016;
- de plaats en maten van vensters, deuren en galmgaten: afgemeten op de foto's van de voorgevel en de zuidzijde;
- de noordgevels: aangenomen gelijk aan de zuidkant, want er is geen foto van de noordkant;
- de vensters in het zalencentrum: aangenomen, op een regelmatige steek.

**Weggelaten:**

- de uurwerkplaten, de bol, het kruis en de windwijzer van de spits, en het kruis op de kruising: kleiner dan 0,9 m;
- de afdekking van de topgevels, de goten en de luifel boven de zijdeur: minder dan 0,3 m reliëf of een vrije overhang;
- de dakramen en de lichtstraat in het platte dak: vlak in het dak;
- de leuningen bij de stoep van de voorgevel.

## Controle

- Eén gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook per doorsnede.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (35 naar 34 gebouwen). De voet ligt mediaan 0,48 m onder het PDOK-maaiveld (min 0,37, max 0,61).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Oosterwolde_(G),_Groote_Woldweg_26_-_Dorpskerk>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Oosterwolde,_Gelderland>
- Wikidata: <https://www.wikidata.org/wiki/Q63691289>
- OpenStreetMap: <https://www.openstreetmap.org/way/282338225>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000001493>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
