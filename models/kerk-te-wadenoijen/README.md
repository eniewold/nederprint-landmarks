# Kerk te Wadenoijen (Wadenoijen)

De Kerk te Wadenoijen (ook Lingekerk) is de hervormde dorpskerk aan de Lingedijk 23 in Wadenoijen, gemeente Tiel. Het schip is romaans en van tufsteen (12e-13e eeuw), met lisenen en rondbogen rond kleine rondboogvensters. Het hogere bakstenen koor uit de 15e eeuw heeft een driezijdige sluiting, steunberen en spitsboogvensters. De tufstenen westtoren (12e eeuw, de klokkenverdieping in baksteen) heeft galmgaten met deelzuiltjes en een ingesnoerde naaldspits. Kerk en toren zijn rijksmonumenten (35621 en 35622) en vormen samen één BAG-pand (bouwjaar 1450).

## Bestanden

- `kerk-te-wadenoijen.glb`: één node `building:kerk`, meters, Y omhoog.
- `kerk-te-wadenoijen.json`: catalogusitem.
- `kerk-te-wadenoijen-1-1000.stl` en `kerk-te-wadenoijen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het schip op de as, op RD 154446,05, 431714,69 en NAP +6,10. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +6,04 tot +6,13 aan de zuid- en westkant en op +6,24 tot +6,31 aan de noordkant. De voet loopt 0,3 m onder de oorsprong door. `groundOffsetMetres` is -0,45: met -0,3 lag de voet in de export maar 0,41 m (mediaan) onder het PDOK-maaiveld. De twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- vier langs de zuidgevel van schip en koor;
- vier langs de noordgevel van schip en koor;
- één voor de sluiting van het koor;
- drie rond de toren en de westgevel van het schip.

De X-as loopt langs de langsgevels: 1,855 graden in RD (vrijwel oost), de richting van de BAG-gevels en van de nokken in de 3D BAG. -X wijst naar de toren, +Y naar het noorden.

## Onderdelen

- **Schip**: 13,57 bij 10,41 m (BAG) onder een zadeldak met helling 1,0 (45 graden; AHN 1,0 tot 1,05, 3D BAG 45 tot 46 graden).
  - De nok ligt op NAP +16,30 (AHN 16,2 tot 16,3), de goten op de muur op +11,10 (3D BAG 11,07 tot 11,12).
  - Aan de westkant staat een topgevel aan weerszijden van de toren: het AHN laat het dak tot de westgevel op volle hoogte doorlopen.
- **Goten van het schip**: 0,3 m overstek, plaat 0,2 m dik, onderkant onder 45 graden.
- **Lisenen en boogvelden**: aan zuid- en noordgevel lisenen op de hoeken en drie ertussen. Daartussen liggen vier velden van 2,4 m breed, 0,25 m terug, onder een boog met de top op 4,1 m. In elk veld zit een klein rondboogvenster van 0,7 m; in het westelijke veld van de noordgevel ook de deur.
- **Koor**: 9,85 m lang en 7,85 m breed, met een driezijdige sluiting vanaf 7,1 m achter de oostgevel van het schip; de oostzijde is 3,73 m breed (BAG, symmetrisch om de as gelegd).
  - Zadeldak met helling 1,452 (55 graden; AHN 1,43, 3D BAG 55 tot 59 graden), nok op NAP +19,15 (3D BAG 19,04 tot 19,21) en goten op +13,45 (3D BAG 13,28 tot 13,48).
  - Over de sluiting loopt een driezijdig schild met dezelfde helling.
  - Langs alle zijden een gootlijst van 0,35 m met een onderkant onder 45 graden.
- **Westgevel van het koor**: steekt boven het schipdak uit, met een gevelrand 0,25 m boven de dakvlakken en de schoorsteen op de top (bovenkant NAP +20,0; AHN NAP +19,5 op de gevel).
- **Steunberen**: 0,8 m breed, in drie trappen (1,0, 0,75 en 0,5 m uitsprong tot 2,2, 4,6 en 6,3 m) met afzaten onder 45 graden. Er staan er twee op de zijgevels tussen de twee traveeën en vier diagonaal op de hoeken van de sluiting.
- **Toren**: 4,44 bij 4,53 m. De BAG geeft de west-, noord- en zuidgevel; de oostgevel is afgeleid uit het AHN, waarin de spits op de torenas staat.
  - Muren tot NAP +18,85 (3D BAG-dakranden 18,4 tot 19,1), met een kraag onder 45 graden onder de voet van de spits, die 0,35 m overstekt.
- **Ingesnoerde naaldspits**:
  - Een geknikte vierzijdige voet loopt van de goot (NAP +18,85) via een knik op 0,6 m binnen de goot (+19,55) naar een achtzijdige naald.
  - De naald heeft op NAP +21,5 een apothema van 1,45 m en loopt tot de top met de bol op +28,4. Het AHN geeft 28,6 op de top (met kruis), 24,3 op 0,9 m en 21,9 op 1,4 m van de as.
  - Op de voet van de naald staan vier dakkapellen van 1,0 m breed, met uurwerk of luik.
- **Vensters en deuren** (blinde nissen met een spitse bovenkant van 45 graden; de rondbogen van het schip zijn zo benaderd):
  - Koor: in de westelijke travee aan beide kanten een blinde spitsboog van 2,4 m. In de oostelijke travee en in de drie zijden van de sluiting staat een spitsboogvenster van 1,2 tot 1,3 m (2,0 tot 5,7 m).
  - Toren: de westdeur van 1,3 m met een venster erboven en spleetvensters in de noord- en zuidgevel. Op de klokkenverdieping zit in elke gevel een galmgat van 1,1 m (10,3 tot 12,0 m).

## Vervangen panden

- `0281100000000527`: schip, koor en toren.

De pastorie (`0281100000002147`, 1843) staat ruim 15 m oostelijk en raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- Het silhouet van de spits: de hoogte van de knik en de bol is geschat uit het AHN en de verhoudingen op foto's van zuid en zuidwest. Het aantal dakkapellen is aangenomen: op foto's zijn een luik op de zuidzijde en uurwerken aan oost- en noordkant te zien.
- De maten van de steunberen, de vensters, de boogvelden, de galmgaten en de deuren, uit de foto's van zuid, zuidwest en noordoost.
- De blinde spitsboog in de westelijke travee aan de noordkant van het koor: op foto's is alleen de zuidkant zichtbaar.

**Weggelaten:**

- het kruis en de windvaan op de spits en het kruis op het koor: dunner dan 0,9 m;
- de natuurstenen banden en de plint van het koor en de deelzuiltjes in de galmgaten: minder dan 0,3 m reliëf;
- de dichtgemetselde deuropening in de zuidgevel van het schip: kleiner dan 0,9 m reliëf in de gevel;
- de schuurtjes tegen de toren die op oude foto's staan: zijn afgebroken (luchtfoto).

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden. In de export is de opvulling 0,1 mm³ op 2846 mm³.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (7 naar 6 gebouwen).
- De voet ligt binnen de muren mediaan 0,56 m onder het PDOK-maaiveld (min 0,45, max 0,72).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Wadenoijen,_Lingedijk_23_-_Lingekerk>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/35621> en <https://monumentenregister.cultureelerfgoed.nl/monumenten/35622>
- Wikimedia Commons (foto's, alleen als referentie): <https://commons.wikimedia.org/wiki/File:KerkWadenoijen.JPG> en de RCE-foto's van Wadenoijen
- OpenStreetMap: <https://www.openstreetmap.org/way/298162074>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0281100000000527>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
