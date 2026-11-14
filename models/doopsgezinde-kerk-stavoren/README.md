# Doopsgezinde Kerk (Stavoren)

Doopsgezinde kerk (vermaning) aan de Voorstraat 43 in Stavoren. De BAG geeft 1851 als bouwjaar; Reliwiki noemt 1858 als jaar van ingebruikname. De kerk heeft geen monumentstatus. Het is een torenloos bakstenen zaalkerkje onder een zadeldak, met een driezijdige oostsluiting onder een schild. Aan de Voorstraat (west) staat een gepleisterde topgevel met twee hoekpijlers, een luifel boven de deur, een lunetvenster en een ruitvormig luikje. Op de top staat een sokkel met een smeedijzeren bekroning en windvaan.

## Bestanden

- `doopsgezinde-kerk-stavoren.glb`: één node `building:kerk`, meters, Y omhoog.
- `doopsgezinde-kerk-stavoren.json`: catalogusitem, met `groundSamplePoints` rondom de gevels.
- `doopsgezinde-kerk-stavoren-1-1000.stl` en `doopsgezinde-kerk-stavoren-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 153136,56, 543978,23, op maaiveld (AHN-maaiveld circa NAP +1,15 m) op de nok, ongeveer midden in het schip. De X-as loopt langs de nok, van de topgevel aan de Voorstraat (west) naar de sluiting (oost). Hij staat op 15,5 graden in RD, gemeten aan de nok in de 3D BAG (zuidmuur 15,6 graden). +Y wijst naar het noorden. De onderkant ligt 0,3 m onder maaiveld (`groundOffsetMetres` -0,3).

## Onderdelen

- **Schip** op de BAG-contour: 6,9 m breed en 14,5 m lang tot de oostmuur. De driezijdige sluiting begint 2,35 m voor de oostmuur; de oostmuur zelf is 2,8 m breed.
- **Dak**:
  - een zadeldak met een helling van 1,2 (50 graden) en de nok op +9,25 m (NAP +10,4), uit het AHN-DSM en de 3D BAG;
  - goot op de muurlijn op +5,11 m (NAP +6,26);
  - drie schildvlakken boven de sluiting, die van dezelfde goot naar het nokeinde lopen (58 tot 62 graden, zoals in de 3D BAG en het DSM);
  - rondom een bakgoot van 0,3 m op een kraag van 45 graden.
- **Topgevel**:
  - een gevel die 0,2 m boven de dakvlakken uitsteekt (afdekking);
  - twee hoekpijlers van 0,95 m die 0,31 m voor de gevel en 0,1 m buiten de zijmuur staan (BAG-contour), tot 0,6 m boven de goot;
  - een sokkel van 0,9 m op de top, tot +10,0 m (NAP +11,15);
  - een luifel boven de deur van 2,0 × 0,7 m op een kraag van 45 graden.
- **Vensters en deuren als blinde nissen** met een top van 45 graden:
  - in de zuidgevel vier traveeën van 3 m: in de westelijke een dichtgezette rondboog boven twee rechthoekige vensters, daarna drie hoge rondboogvensters;
  - in de noordgevel dezelfde drie hoge vensters;
  - in de topgevel de deur, het lunetvenster als driehoek van 45 graden en het luikje als ruit.

## Geschat en weggelaten

**Geschat:**

- de maten van de topgevel: pijlerhoogte, sokkel, luifel, deur, lunet en luikje. Ze komen uit de frontale ansichtkaart en schuine foto's, geschaald op de BAG-breedte en de AHN-nokhoogte;
- de plaats van de vensters in de zuidgevel, uit schuine foto's;
- de vensters in de noordgevel. Die staat 0,6 m van het buurpand en is op geen enkele foto te zien; ze zijn gelijk aan de zuidgevel aangenomen;
- de goothoogte boven de sluiting: gelijk gehouden aan de zijgoten.

**Weggelaten:**

- de smeedijzeren bekroning met windvaan op de sokkel (te dun);
- de verdiepte panelen en de horizontale band op de topgevel (geen volume);
- de klossen onder de goot en de ontluchtingspijp op het dak (kleiner dan 0,9 m);
- het hek voor de topgevel (leuningwerk);
- eventuele vensters in de sluiting (niet op foto's te zien).

## Controle

Het model is één gesloten solid (genus 0, 708 m³; 3D BAG LoD2.2: 700 m³). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (66 tegen 67 gebouwen). De voet staat op het maaiveld: het PDOK-maaiveld binnen de muren ligt 0,33 tot 0,79 m boven de voet, mediaan 0,50.

## Bronnen

- [Reliwiki: Stavoren, Voorstraat 43 - Vermaning](https://reliwiki.nl/index.php/Stavoren,_Voorstraat_43_-_Vermaning), met foto's van de topgevel en de zuidgevel (2009, 2017) en een ansichtkaart
- [OpenStreetMap way 287503107](https://www.openstreetmap.org/way/287503107)
- BAG-pand 0104100000131161 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000131161)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
