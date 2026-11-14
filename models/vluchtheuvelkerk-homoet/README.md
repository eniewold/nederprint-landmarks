# Vluchtheuvelkerk (Homoet)

De Vluchtheuvelkerk aan de Homoetsestraat 19 in Homoet (gemeente Overbetuwe) werd in 1869 in gebruik genomen. Het is een kleine neogotische zaalkerk van de Hervormde gemeente Valburg-Homoet en een gemeentelijk monument (Reliwiki). De kerk staat op een vluchtheuvel: rond de muren ligt het maaiveld op NAP +10,0, de wei eromheen op NAP +8,1. Het is een bakstenen kerk op een lichte plint, onder een zadeldak met een schild aan de westkant. Langs de zijgevels staan lisenen tussen vier traveeën met elk een spitsboogvenster. De oostgevel is de voorgevel. Die heeft hoekpilasters met een kap, een gevel met verhoogde afdekking en in het midden een torentje dat in de gevel staat. Het torentje heeft een deur, een waterlijst, een spitsboogvenster, een rond venster en een kroonlijst. Daarop staat een houten lantaarn met spitsbogen en een vierzijdige leien spits. Volgens Reliwiki is het oorspronkelijke torentje ooit in versoberde vorm vervangen.

## Bestanden

- `vluchtheuvelkerk-homoet.glb`: één node `building:kerk`, meters, Y omhoog.
- `vluchtheuvelkerk-homoet.json`: catalogusitem.
- `vluchtheuvelkerk-homoet-1-1000.stl` en `vluchtheuvelkerk-homoet-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 182770,95, 438372,89, midden in het schip, op NAP +10,0. Volgens het AHN ligt het maaiveld rond de muren op NAP +9,9 tot +10,0. Op 3 tot 4 m van de muren zakt het naar NAP +9,0 tot +9,3, de flank van de vluchtheuvel. De dertien `groundSamplePoints` liggen daarom dicht bij het gebouw: 0,7 tot 0,8 m buiten de gevels, langs beide zijgevels, voor de westgevel en voor de voorgevel. De voet loopt 0,3 m onder de oorsprong door. `groundOffsetMetres` is -0,5: met -0,3 lag de voet maar 0,41 m (mediaan) onder het PDOK-maaiveld binnen de muren.

De X-as loopt langs de nok naar de voorgevel (oostzuidoost): -26,98 graden in RD, langs de lange BAG-gevels. De nok in het AHN loopt evenwijdig. +Y wijst naar het noordnoordoosten.

## Onderdelen

- **Schip**: 15,8 bij 8,29 m (BAG). Het zadeldak en het schild zijn gefit op het AHN-DSM (rms 0,03 tot 0,04 m): helling zuid 0,784, noord 0,797, schild 0,791. Het model gebruikt overal helling 0,79, met de nok op NAP +19,48 en de dakvoet op de muur op NAP +16,21. Het schild begint 4,13 m uit de westgevel. De gootlijst is een kraag van 45 graden die 0,3 m uitsteekt.
- **Voorgevel**: 0,6 m dik, met een afdekking 0,3 m boven het dakvlak (AHN 17,6 tot 17,7 naast de hoekpilasters).
- **Hoekpilasters**: 0,9 m in het vierkant, 0,25 m voor beide gevels, tot NAP +17,2. Ze hebben een kap die uitloopt in een lage piramide tot NAP +17,75 (AHN 17,6 tot 17,7).
- **Lisenen**: drie per zijgevel op de traveegrenzen, 0,6 m breed en 0,3 m voor de gevel, met een schuine afdekking onder de gootlijst. Op de westhoeken staat een hoekpijler van 0,9 m.
- **Torentje**: een schacht van 2,73 bij 2,55 m, die 0,88 m voor de gevel uitspringt (BAG) en 1,85 m het schip in loopt (AHN-DSM). De schacht loopt tot NAP +19,85, met een kroonlijst van 0,3 m tot NAP +20,15 (AHN 20,0 tot 20,1). Op NAP +13,6 loopt een waterlijst van 0,15 m.
- **Lantaarn en spits**: een lantaarn van 1,9 m tot NAP +21,85 (AHN 21,5 tot 21,8), met een kroonlijst van 0,15 m. Daarop staat een vierzijdige spits van 2,2 m tot NAP +24,4. Het AHN ziet de spits tot NAP +24,0, op een cel van 0,5 m.
- **Vensters, deur en lantaarnbogen** (blinde nissen van 0,3 m of dieper):
  - Zijgevels: per travee een spitsboogvenster van 1,0 m, van NAP +12,4 tot +15,3.
  - Torentje: een deur van 1,3 m onder een segmentboog (tot NAP +12,3), een spitsboogvenster van 1,1 m (NAP +13,9 tot +16,6) en een rond venster van 0,8 m (NAP +17,9).
  - Lantaarn: op elke zijde een spitsboog van 0,9 m.

## Vervangen panden

- `1734101000028395`: de kerk met het torentje.

Binnen 25 m van het model staan geen andere BAG-panden.

## Geschat en weggelaten

**Geschat:**

- De maten van vensters, deur, rond venster, waterlijst en lantaarnbogen komen uit de foto's (Commons), geschaald op de dakvoet en de kroonlijst uit het AHN.
- De top van de spits (NAP +24,4) ligt boven de hoogste AHN-cel. De verhouding tussen lantaarn en spits komt uit de foto's.
- De lantaarn is in werkelijkheid open. Hij is dicht gemodelleerd, met de bogen als nissen, omdat de houten stijlen dunner zijn dan 0,9 m.
- De westgevel is dicht gemodelleerd. Geen van de foto's toont hem frontaal.

**Weggelaten:**

- het kruis met de windhaan, de rondboogfries onder de goot en onder de kroonlijst van de toren, de plint, de regenpijpen, de gevelsteen boven de deur en de kruisvormige vulling van het ronde venster: dunner dan 0,9 m of minder dan 0,3 m reliëf.
- de trap, het hek en de beukenhagen op de vluchtheuvel: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (3 naar 2 gebouwen).
- Met `groundOffsetMetres` -0,5 ligt het PDOK-maaiveld binnen de muren mediaan 0,61 m boven de voet (min 0,55, max 0,67).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Homoet,_Homoetsestraat_19_-_Vluchtheuvelkerk>
- Foto's: <https://commons.wikimedia.org/wiki/Category:Homoet>, met name <https://commons.wikimedia.org/wiki/File:Homoet-Hervormde_Kerk_(2).jpg>, <https://commons.wikimedia.org/wiki/File:Homoet-Hervormde_Kerk_(7).jpg> en <https://commons.wikimedia.org/wiki/File:Homoet,_de_Nederlands_Hervormde_Vluchtelingenkerk_GM1734-0151_IMG_8451_2021-03-24_08.44.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/297043209>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000028395>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
