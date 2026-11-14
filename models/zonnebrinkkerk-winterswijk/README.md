# Zonnebrinkkerk (Winterswijk)

De Zonnebrinkkerk aan de Zonnebrink 61 in Winterswijk is in 1906 in gebruik genomen als gereformeerde kerk, op de plaats van een afgebrande voorganger. Architect Tjeerd Kuipers ontwierp een bakstenen kruiskerk met een slanke toren met naaldspits naast de ingang. In 1950 kwam er een kerkenraadskamer bij en in 1981 een kerkcentrum aan de zuidzijde. De kerk is geen monument en vormt met de aanbouwen één BAG-pand (bouwjaar 1905).

## Bestanden

- `zonnebrinkkerk-winterswijk.glb`: één node `building:kerk`, meters, Y omhoog.
- `zonnebrinkkerk-winterswijk.json`: catalogusitem.
- `zonnebrinkkerk-winterswijk-1-1000.stl` en `zonnebrinkkerk-winterswijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de kruising van de nokken van schip en dwarsschip, op RD 246812,52, 443228,76 en NAP +34,40. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +34,34 tot +34,47 rond de kerk en op +34,57 tot +34,69 aan de oostkant. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,45. De twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- twee voor de straatgevel;
- vier langs de noordkant (toren, aanbouw, noordarm);
- twee aan de oostkant;
- vier langs de straatkant en de zuidpunt van het kerkcentrum.

De X-as loopt langs het schip: -31,8 graden in RD (naar het zuidoosten), de richting van de BAG-gevels van de kerk. -X wijst naar de straatgevel aan de Zonnebrink, -Y naar het kerkcentrum.

## Onderdelen

- **Schip**: 19,15 bij 10,6 m (BAG en 3D BAG), van de topgevel tot de oostgevel.
- **Dwarsschip**: 10,2 bij 19,6 m. De nok ligt op u = 13,85 (AHN en 3D BAG 13,75 tot 13,9), niet precies midden tussen de muren. Het westelijke dakvlak van de zuidarm loopt over het kerkcentrum door tot 0,9 m buiten de muur (3D BAG).
- **Daken**: zadeldaken met beide nokken op NAP +46,05 (AHN 46,0 tot 46,1, 3D BAG 46,06 tot 46,12), alle vlakken 41,6 graden (3D BAG 41,1 tot 43,4). De goten van het schip liggen op NAP +41,35; de kilgoten ontstaan waar de daken elkaar snijden.
- **Topgevel aan de straat**: met een gemetselde pinakel van 0,9 m op de top, 1,4 m boven de nok.
- **Ingangsportaal**: voor de topgevel, 6,6 m breed, met een lessenaarsdak van NAP +37,6 aan de straat tot +39,0 tegen de gevel (3D BAG 31 graden) en in het midden een topgeveltje van 3,5 m boven de deur tot NAP +39,8.
- **Toren**: 2,9 bij 3,67 m (BAG), in de rooilijn van het portaal.
  - Schacht tot de kroonlijst op NAP +48,7.
  - Op elke zijde een uurwerkfronton van 1,7 m breed tot NAP +50,1.
  - Een achtkante leien naaldspits met vier hoekbroches tot NAP +58,6. Het AHN-DSM meet 57,66 op een cel van 0,5 m naast de top.
- **Lage aanbouw** tussen toren en noordarm: lessenaarsdak van NAP +40,0 aan de straatkant tot +41,6 tegen het dwarsschip (3D BAG 25,7 graden).
- **Schoorsteen** tegen de noordhelft van de oostgevel: 0,9 m, 1 m boven het dakvlak.
- **Kerkcentrum (1981) en kerkenraadskamer (1950)**: 26 dakvlakken uit de 3D BAG, elk als vlakvergelijking boven zijn veelhoek.
  - Afgeknotte schilddaken met pannen rondom: goten op NAP +37,9 tot +38,3, platte toppen op +39,5 (noordwestblok, lantaarn op het platte dak, oostblok) en +39,95 (zuidblok).
  - Platte daken op NAP +38,2 tot +38,4; het aanbouwtje achter het koor op +37,65.
  - Een glazen frontontje van 2,4 m in het westelijke dakschild van het noordwestblok.
- **Plint**: het hele BAG-pand tot 3,0 m, zodat er tussen de delen geen gaten vallen.
- **Vensters en deuren**: blinde nissen van 0,35 m met een spitse bovenkant van 45 graden; zo zijn de rond- en spitsbogen benaderd.
  - Toren: deur, spitsboogvenster, galmgaten op alle vier zijden, venster in de noordzijde.
  - Topgevel: drie spitsboogvensters boven het portaal, het middelste hoger. Portaal: deur en een venster.
  - Kopgevels van het dwarsschip: vijf spitsboogvensters, in het midden het hoogst; in de noordgevel daaronder vijf lage vensters en een deur.
  - Zuidmuur van het schip: vier rondboogvensters boven het kerkcentrum. Oostgevel: drie blinde spitsboognissen.
  - Aanbouw: twee hoge vensters en een deur.

## Vervangen panden

- `0294100000411401`: kerk, toren, aanbouwen en kerkcentrum.

De buurpanden aan de noordkant (`0294100000382768` en `0294100000381490`) liggen meer dan 4 m van de toren, het pand aan de oostkant (`0294100000396081`) circa 18 m van het kerkcentrum. Ze raken het model niet.

## Geschat en weggelaten

**Geschat:**

- De kroonlijst, de uurwerkfrontons en de top van de spits: uit de frontale foto, geschaald op maaiveld en nok, en het AHN-DSM rond de top.
- De achtkante spits met broches: uit foto's; het DSM is op de leien grotendeels leeg.
- De maten en plaatsen van de vensters, deuren, de pinakel en de schoorsteen: uit foto's van 2009, 2020 en 2023.
- Het topgeveltje van het portaal en de plaats van het glazen frontontje: uit foto's en een vlakke strook in het dakschild van de 3D BAG.

**Weggelaten:**

- het kruis en de windwijzer op de spits: dunner dan 0,9 m;
- de witte banden, de hoekblokken en de muurankers: minder dan 0,3 m reliëf;
- het kleine venster in de top van de straatgevel: kleiner dan 0,9 m;
- een tweede glazen frontontje dat op foto's verder naar het zuiden staat: niet terug te vinden in het AHN of de 3D BAG;
- de zonnepanelen op de daken van het kerkcentrum.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt.
- De voet ligt binnen de muren mediaan 0,62 m onder het PDOK-maaiveld (max 0,74).
- Het minimum is -1,09 m. Dat komt van een put van circa 2,3 m diep in het AHN (NAP +32,05), waarschijnlijk een kelderuitgang, aan de zuidoosthoek van het zuidblok. Het PDOK-terrein loopt daar onder de rand van het model schuin weg. Op de rest van de voetafdruk ligt de voet in het maaiveld.

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Winterswijk,_Zonnebrink_61_-_Zonnebrinkkerk>
- Wikipedia: <https://nl.wikipedia.org/wiki/Zonnebrinkkerk>
- Wikidata: <https://www.wikidata.org/wiki/Q2617346>
- Wikimedia Commons (foto's, alleen als referentie): <https://commons.wikimedia.org/wiki/Category:Zonnebrinkkerk_(Winterswijk)>
- OpenStreetMap: <https://www.openstreetmap.org/way/275456767>
- 3D BAG (CC BY 4.0): <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000411401>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
