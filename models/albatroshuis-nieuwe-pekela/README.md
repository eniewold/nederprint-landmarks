# Albatroshuis (Nieuwe Pekela)

Het Albatroshuis aan de Abraham Westersstraat A 83 in Nieuwe Pekela is de voormalige doopsgezinde kerk uit 1852. Het jaartal MDCCCLII staat op het fronton boven de deur. Het is een bakstenen zaalkerk met een ingezwenkte tuitgevel aan de straat. Nu is het het onderkomen van het Groninger Christelijk Mannenkoor Albatros, dat voortkwam uit de sigarenfabriek Albatros. Het gebouw is geen monument.

De BAG noemt 1852 als bouwjaar. Kerk, verbindingsdeel en de lange, lage aanbouw erachter vormen samen één BAG-pand.

## Bestanden

- `albatroshuis-nieuwe-pekela.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `albatroshuis-nieuwe-pekela.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `albatroshuis-nieuwe-pekela-1-1000.stl` en `albatroshuis-nieuwe-pekela-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-albatroshuis-nieuwe-pekela.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (261500,8; 567623,8), midden in het schip tussen de zijgevels. Hij ligt op NAP +2,4 m, het maaiveld langs de kerk (AHN-DTM 2,3 tot 2,5). Bij de aanbouw ligt het maaiveld 2,0 tot 2,2; daarom ligt de vlakke onderkant op -0,5 m.

- Lokale +X loopt langs de nok naar de voorgevel aan de straat (zuidoost), 40,4 graden onder oost (xAxis 0,761538; -0,648120). Die richting komt uit de vlakfit van beide dakvlakken in het AHN-DSM en klopt met de BAG-gevels.
- Lokale +Y wijst naar het noordoosten. De aanbouw ligt op -X.
- `groundOffsetMetres` is -0,65. Met -0,3 lag de voet in de export mediaan maar 0,32 m onder het PDOK-maaiveld en bij de aanbouw vrijwel erop (min 0,03): het PDOK-terrein onder de kerk ligt hoger dan de paden rondom.

Het model vervangt BAG-pand 0765100000001752.

De tien maaiveldpunten liggen rond de kerk zelf: vier langs elke zijgevel, 0,8 m buiten de muur, en twee voor de voorgevel. Langs de aanbouw en erachter staan bewust geen punten. Het maaiveld ligt daar 0,2 tot 0,7 m lager, en met punten daar zakt de kerk weg. De onderkant op -0,5 m houdt de aanbouw op dat lagere maaiveld verankerd.

## Onderdelen

- **Schip**: 8,4 m breed, 13,1 m lang van de voorgevel tot de sluiting.
  - De achterzijde is driezijdig gesloten, tot 15,45 m achter de voorgevel.
  - Op elke zijgevel staan lisenen met daartussen vier spitsboogvensters als blinde nissen.
- **Dak**: zadeldak van 45 graden (vlakfit 45,2 en 45,3 graden) met de nok op NAP +12,47 m en de dakvoet op NAP +8,3.
  - Boven de sluiting ligt een veelhoekig schild: achtervlak 56 graden, schuine vlakken 51 en 53,5 graden (vlakfit).
  - Rondom een overstek van 0,55 m met de gootbak op een kraag van 45 graden.
- **Voorgevel (ingezwenkte tuitgevel)**:
  - Twee zware hoekpilasters, 0,3 m voor de gevel en buiten de zijgevels. Daarop liggen lichte dekstenen als schouders, tot NAP +9,8.
  - De flanken zwenken vanaf de schouders in naar een hals van 3,0 m breed.
  - Op de hals ligt de brede deklijst, van NAP +11,3 tot +12,55, met een kroonlijst op een kraag van 45 graden.
  - In het midden een rondboogveld, 0,3 m diep, met twee smalle spitsboogvensters.
  - Links en rechts daarvan een groot spitsboogvenster.
  - Onderin de deuromlijsting met het fronton, 0,25 m voor de gevel, met de deur als nis.
- **Verbindingsdeel**: tegen de achtergevel, 3,46 m breed, plat op NAP +5,8.
- **Aanbouw**: 16,45 bij 8,86 m met een flauw zadeldak (16 graden).
  - De nok ligt op NAP +6,2, de goten op NAP +5,15 (zuidwest) en +4,7 (noordoost).

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakvlakken, de nok en de dakvoet van het schip;
- de schilden boven de sluiting;
- de as van het gebouw.

De aanbouw en het verbindingsdeel komen uit de 3D BAG (LoD2.2) en het DSM.

Uit twee foto's van de voorgevel geschat zijn:

- de hoogte van de schouders en de dikte van de deklijst;
- de vorm van de ingezwenkte flanken;
- de plaats en maten van de vensters, de deur, de deuromlijsting en het fronton;
- het rondboogveld;
- de lisenen en de vensters op de zijgevels (vier per zijde).

Volgens het DSM komt de deklijst maar net boven de nok uit. De ingezwenkte flank loopt daarom vanaf de schoudersteen in een kwartcirkel naar de hals, maar nooit lager dan 0,4 m boven het dakvlak; in het midden volgt hij het dak. Het rondboogveld is als nis met een spitse top van 50 graden gemodelleerd, net als de vensters.

Van de achterzijde en de schuine gevels van de sluiting zijn geen foto's gevonden. Die gevels zijn dicht gelaten.

Weggelaten op 1:1000:

- de regenpijpen, de lantaarns en de brievenbus;
- de donkere plint;
- de ontluchting op het zuidwestelijke dakvlak;
- de ramen van de aanbouw;
- de tuin met de bolle heesters voor de kerk.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 33 PDOK-gebouwen in de uitsnede, zonder 34.

De voet ligt mediaan 0,67 m onder het PDOK-maaiveld (min 0,38, max 0,80).

## Bronnen

- [3D BAG pand 0765100000001752](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000001752) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, aanbouw en adres.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de deklijst en het maaiveld.
- [OpenStreetMap way 285650131](https://www.openstreetmap.org/way/285650131): naam Albatroshuis en voormalige doopsgezinde kerk.
- [Monumenten in Nederland: Groningen (DBNL)](https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0081.php): "zaalkerk met ingezwenkte tuitgevel", 1852.
- [Wikimedia Commons: Nieuwe Pekela - doopsgezinde kerk](https://commons.wikimedia.org/wiki/File:Nieuwe_Pekela_-_doopsgezinde_kerk.jpg): voorgevel en zuidwestgevel.
- [Komoot: Albatros-gebouw](https://www.komoot.com/highlight/6272066): voorgevel en noordoostgevel, en het gebruik door het koor.
