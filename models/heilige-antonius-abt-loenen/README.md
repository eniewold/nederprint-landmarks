# Heilige Antonius Abt (Loenen)

De rooms-katholieke kerk Heilige Antonius Abt staat aan de Hoofdweg 51 in Loenen (gemeente Apeldoorn). Het is een neoclassicistische waterstaatskerk van E. Kroon, ingewijd op 8 september 1849. De toren in de voorgevel is rijksmonument 8183: een slanke bakstenen romp met gebosseerd metselwerk rond de ingang, twee achtkante houten geledingen met omgangen en een naaldspits. In 1927 kreeg de kerk twee lage zijbeuken.

In de BAG zijn kerk, toren, zijbeuken en sacristie samen één pand, met bouwjaar 1849.

## Bestanden

- `heilige-antonius-abt-loenen.glb`: één node `building:kerk`, in meters, Y omhoog.
- `heilige-antonius-abt-loenen.json`: het catalogusitem.
- `heilige-antonius-abt-loenen-1-1000.stl` en `heilige-antonius-abt-loenen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 198472,5, 459488,0, midden in het schip. Ze ligt op NAP +22,0.

De X-as loopt langs de nok van de toren naar het koor, op 55,75 graden in RD (naar het noordoosten). De BAG-gevels en de AHN-nok lopen daar evenwijdig aan. +Y wijst naar het noordwesten. De toren staat aan de -X-kant, aan het plein; de zuidoostkant ligt aan de Hoofdweg.

Volgens het AHN (dtm_05m) ligt het maaiveld rondom op NAP +21,8 (zuidoostkant) tot +22,1 (voor en noordwest). De catalogus heeft twaalf `groundSamplePoints` op 0,6 tot 1,0 m buiten de gevels, rondom. `groundOffsetMetres` is -0,3.

## Onderdelen

- **Schip**:
  - 11,5 m breed (BAG) onder één leien zadeldak. Een vlakfit op het AHN over 20 m geeft hellingen van 0,956 en 0,955 (43,7 graden; rms 0,12 en 0,07 m), de nok op NAP +34,74 en de goten op NAP +29,1 tot +29,4.
  - Aan de voorkant loopt het dak met een steil schild (helling 1,5, 56 graden, AHN) achter de toren af; aan de achterkant over een driezijdige koorsluiting met drie schilden van helling 1,0 (AHN: de nok eindigt op 5 m van de achtergevel).
  - Onder de goot loopt rondom een witte kroonlijst van 0,3 m op een schuine kraag.
  - De voorste travee naast de toren (het oude schip van 1849) heeft op de voorgevel per kant twee rondboogvensters boven elkaar en op de zijgevels een drielicht boven en een venster onder, als nissen.
  - Op de hoeken van de koorsluiting staan steunberen van 0,8 m (BAG) met een versnijding.
- **Zijbeuken** (1927): plat dak op NAP +26,3 (AHN) met een kroonlijst, per travee een rondboogvenster als nis. Tussen de traveeën staan op de BAG-steunberen schoorwanden van 1,0 m breed met een zadeldakje waarvan de nok van NAP +29,3 aan de schipmuur naar +27,3 op de beer afloopt (AHN 29,1-29,5 en 27,3-27,4).
- **Sacristie** aan de noordwestkant van het koor: plat dak op NAP +24,6 (AHN).
- **Toren**:
  - 3,2 m in het vierkant in de voorgevel, met het ingangsrisaliet 0,7 m vóór de gevel (BAG). Het risaliet heeft een kroonlijst op NAP +26,6, een rondboogdeur als nis en daarboven een beeldnis.
  - Een rondboogvenster op de voorkant en beide zijkanten, de kroonlijst van de romp tot NAP +34,75.
  - Onderste achtkante geleding (2,5 m over de vlakken) met acht galmgaten als nis en een kroonlijst tot NAP +37,8; bovenste geleding (1,7 m) met acht open bogen als nis en een kroonlijst tot NAP +40,0.
  - Achtzijdige naaldspits tot NAP +44,6. Het AHN-maximum is 45,1 op het hart van de toren (met kruis en haan).

## Vervangen panden

- `0200100000710701`: kerk, toren, zijbeuken en sacristie.

Geen ander pand raakt het model. Het schuurtje achter de kerk (`0200100003972643`, 2007) staat een paar meter achter de sacristie en blijft staan.

## Geschat en weggelaten

**Geschat:**

- De hoogtes van de torengeledingen (risaliet, kroonlijst, beide achtkante geledingen en hun kroonlijsten, spitstop): uit de verticaal gecorrigeerde RCE-foto's, geschaald op de kroonlijst van de voorgevel (AHN NAP +29,0), en gecontroleerd tegen het AHN rond de toren.
- De breedte van de torenromp (3,2 m) en de doorsneden van de geledingen: uit de foto's en het AHN; de BAG geeft alleen het risaliet.
- De openingen: deur, beeldnis, vensters en galmgaten, uit de foto's.
- De vorm van de schoorwanden (zadeldakje met een rechte, aflopende nok): het AHN meet alleen de nok; op de foto's hebben de dakjes een getrapte rand.
- De versnijdingen van de steunberen van de koorsluiting.

**Weggelaten:**

- De ijzeren hekken van beide omgangen, het kruis en de haan, de kleine driehoekige dakkapelletjes op het schipdak, de rookpijp, het gebosseerde metselwerk en de wijzerplaten. Ze zijn kleiner dan 0,9 m of hebben minder dan 0,3 m reliëf.
- Vensters in de koorsluiting en de sacristie: op de foto's niet te zien (bomen).

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % volumetoename, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (17 naar 16 gebouwen).
- De voet van de kerk ligt mediaan 0,45 m onder het PDOK-maaiveld (min 0,23, max 0,66).

## Bronnen

- Rijksmonumentenregister (toren): <https://monumentenregister.cultureelerfgoed.nl/monumenten/8183>
- Reliwiki: <https://reliwiki.nl/index.php/Loenen,_Hoofdweg_51_-_Antonius_Abt>
- Wikidata: <https://www.wikidata.org/wiki/Q17613419>
- OpenStreetMap: <https://www.openstreetmap.org/way/268428308>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Roman_Catholic_Church_(Loenen)>
- Foto's:
  - <https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_-_Loenen_-_20359678_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Hoofdstraat,_aanzicht,_exterieur_-_Loenen_-_20141285_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Loenen,_de_katholieke_kerk_RM8183_IMG_3243_2018-05-09_11.44.jpg>
  - <https://commons.wikimedia.org/wiki/File:RKLoenen8183.JPG>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000710701>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
