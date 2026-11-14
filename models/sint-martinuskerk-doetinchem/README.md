# Sint-Martinuskerk (Doetinchem)

De rooms-katholieke Sint-Martinuskerk staat aan de Doetinchemseweg 9 in Wijnbergen, gemeente Doetinchem. Het is een schuurkerk uit 1776-1777: een eenbeukig zaalschip onder een zadeldak. In 1910 kreeg de westkant een neogotische voorgevel met een smalle toren en een naaldspits (Wikipedia). De kerk is rijksmonument 468529, aangewezen om het orgel van J.H. Derdack uit 1872. In 2021 is de kerk aan de eredienst onttrokken; op de actuele PDOK-luchtfoto wordt hij verbouwd. In de BAG is het geheel één pand met bouwjaar 1776.

## Bestanden

- `sint-martinuskerk-doetinchem.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-martinuskerk-doetinchem.json`: catalogusitem.
- `sint-martinuskerk-doetinchem-1-1000.stl` en `sint-martinuskerk-doetinchem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 216780,97, 440950,96, op de as van het schip, op het maaiveld op NAP +13,05. Volgens het AHN ligt het maaiveld rond de kerk op NAP +12,9 (oostkant) tot 13,3 (voorgevel); de 3D BAG geeft 12,9. De catalogus heeft elf `groundSamplePoints` op 0,7 tot 1,0 m buiten de gevels en `groundOffsetMetres` -0,35. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de langsgevels van de voorgevel naar de oostgevel: 14,95 graden in RD. De BAG-gevels liggen op 14,9 tot 15,3 graden, de nok in de 3D BAG op 14,6. +Y wijst naar het noorden.

## Onderdelen

- **Schip**:
  - 29,6 bij 11,55 m (BAG), met een zadeldak met helling 0,943 (43 graden).
  - De nok ligt op de as op NAP +24,5 (3D BAG 24,43 tot 24,59; AHN 24,4 tot 24,6), de goten op +19,05 (3D BAG 19,0 tot 19,1).
  - Een gootlijst kraagt onder 50 graden 0,25 m uit; het dak loopt erover door, ook als kleine overstek langs de topgevels.
  - Zes spitsboogvensters per zijde, als nis van 0,35 m, met lisenen van 0,9 m ertussen (onderaan 0,4 m diep, boven een versprong 0,2 m).
  - Drie driehoekige dakkapellen (uilenborden) van 1,1 m breed en 0,9 m hoog op elk dakschild.
  - Een rechte oostgevel onder het zadeldak.
- **Voorgevel (1910)**:
  - Hoeklisenen van circa 1 bij 1 m (BAG) tot net boven de goot, met een stenen kap.
  - Naast het risaliet een spitsboogvenster met een oculus eronder.
- **Risaliet en toren**:
  - Middenrisaliet van 3,45 m breed en 0,54 m voor de gevel (BAG), tot NAP +23,8.
  - Daarboven schouders die schuin oplopen tot de schacht op NAP +25,5.
  - In het risaliet de rondboogdeur, een spitsboognis van 2,2 m tot NAP +22,1 met daarin de lancetten (als één nis) en het roosvenster.
  - Schacht van 2,3 bij 2,3 m in het vlak van het risaliet, met een oculus tussen de schouders en een galmgat per zijde, tot NAP +28,0.
  - Een kraag van 0,2 m onder 45 graden tot de spitsvoet op NAP +28,3, daarop een achtkante spits met apothema 1,3 m tot NAP +32,4 (AHN 31,8 op een raster van 0,5 m).

## Vervangen panden

- `0222100000601792`: schip, voorgevel en toren.

Tegen het midden van de zuidgevel sluit de gang van het parochiehuis aan (`0222100000594766`, bouwjaar 1958). Dat pand blijft staan; de PDOK-reconstructie ervan is laag en steekt niet door het model. De pastorie (1856) staat ten zuidoosten, los van de kerk.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van het risaliet, de schouders, de schacht en de spitsvoet. Deze komen uit de frontale foto vanuit het westen, geschaald op de goot en de nok uit de 3D BAG.
- de breedte van de schacht (tweederde van het risaliet op de foto) en de spitstop (AHN-top plus een halve rastercel).
- de vensters, nissen, galmgaten, lisenen en dakkapellen: aantal en maat van de foto's vanuit het noordwesten en zuidwesten. Op het zuidschild is alleen de dakkapel bij de toren op foto's te zien; de andere twee zijn van het noordschild gespiegeld.
- de oostgevel: hier zijn geen foto's van gevonden. Het model heeft een vlakke topgevel volgens de 3D BAG.

**Weggelaten:**

- het kruis en de windhaan op de spits, de wijzerplaten, de lancetten afzonderlijk en het maaswerk: dunner dan 0,9 m of minder dan 0,3 m reliëf.
- de lage aanbouw met plat dak (NAP +15,5) aan de zuidoosthoek: hij staat in het AHN, maar niet in de BAG en niet meer op de actuele PDOK-luchtfoto.
- de dakramen uit de verbouwing en de houten klokkenstoel op het kerkhof: kleiner dan 0,9 m of geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (18 naar 17 gebouwen).
- De voet van de kerk ligt mediaan 0,84 m onder het PDOK-maaiveld (min 0,21, max 0,94).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Wijnbergen)>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/468529>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk,_Wijnbergen>
- OpenStreetMap: <https://www.openstreetmap.org/way/261375837>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0222100000601792>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
