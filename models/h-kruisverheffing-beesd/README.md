# H. Kruisverheffing (Beesd)

De Heilige Kruisverheffing staat aan de Voorstraat 21 in Beesd (gemeente West Betuwe). Het is een rooms-katholieke kerk van architect Alfred Tepe, gebouwd in 1876 en 1877 en in gebruik sinds 1876. Volgens het rijksmonumentenregister (16471) is het een "driebeukige hallenkerk met toren" in vormen die zijn geïnspireerd op de late Nederrijnse gotiek. Na een restauratie is de kerk in 2006 opnieuw in gebruik genomen (Reliwiki).

De drie even hoge beuken staan onder één steil zadeldak met dakkapellen. Op de achtergevel staat een dakruiter. Daarachter ligt een smaller koor met een driezijdige sluiting, en aan het eind van beide zijbeuken een lage kapel met een eigen driezijdige sluiting. Aan de Voorstraat staat de toren half voor de voorgevel. Hij heeft drie geledingen en een achtzijdige naaldspits met een opgezette voet.

## Bestanden

- `h-kruisverheffing-beesd.glb`: één node `building:kerk`, meters, Y omhoog.
- `h-kruisverheffing-beesd.json`: catalogusitem.
- `h-kruisverheffing-beesd-1-1000.stl` en `h-kruisverheffing-beesd-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 141902,92, 432947,90 in het schip, op het maaiveld op NAP +4,75. Volgens het AHN ligt het maaiveld rond de kerk op NAP +4,6 (achterkant) tot 5,0 (oostkant). De catalogus heeft tien `groundSamplePoints` op 0,8 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,3. Tegen de westgevel staat een ander pand; daar liggen geen punten.

De X-as loopt langs de nok van de toren naar het koor (zuidzuidoost): -59,25 graden in RD. Dat is de richting van de nok in het AHN: een vlakfit van beide dakvlakken, met de nok recht binnen 0,02 m over 18 m. De BAG-muren staan 1 tot 2 graden scheef. +Y wijst naar het oostnoordoosten.

## Onderdelen

- **Hallenschip**: 25,6 bij 15,8 m.
  - Eén zadeldak over de drie beuken, als planvergelijkingen uit het AHN: helling 51,8 graden (fit 51,6 en 51,9, rms 0,05), nok op NAP +25,92, goten op +15,9.
  - Vijf traveeën met spitsboogvensters als nissen aan beide langsgevels.
  - Steunberen tussen de traveeën (0,9 m breed, tot NAP +13,3) en schuine hoekberen op de voorhoeken.
  - Een spitsboogvenster in de voorgevel van elke zijbeuk.
  - Acht dakkapellen, vier per dakvlak, verspringend in twee rijen (AHN-residuen van 1,0 tot 1,4 m).
  - Een dakruiter van 1,3 m in het vierkant op de top van de achtergevel, met een achtzijdig spitsje tot NAP +29,6.
- **Koor**: 8,2 m breed, met een driezijdige sluiting tot 7,8 m achter de achtergevel van het schip.
  - Zadeldak van 52 graden met de nok op NAP +21,33 en goten op +16,0 (AHN-fit 1,28 en 1,30 per m).
  - De sluiting heeft drie schilden van 56 graden (AHN-fit voorvlak 1,52 per m).
  - Een groot venster in elk vlak van de sluiting en beren op de hoeken.
- **Kapellen**: aan het eind van beide zijbeuken, 3,8 m breed, tot 3,8 m achter de achtergevel van het schip.
  - Zadeldak met de nok midden op de beuk op NAP +15,4 (AHN-fit 15,42 en 15,47) en goten op +12,9.
  - Een driezijdige sluiting met schilden van dezelfde helling en een venster in het voorvlak.
- **Toren**:
  - een onderbouw van 6,4 m in het vierkant, 1,9 m voor de voorgevel, tot de eerste geleding op NAP +16,0, met het portaal en een venster in de voorgevel;
  - daarboven 0,25 m ingesprongen (5,9 m) tot de goot op +30,9, met drie lancetnissen in de tweede geleding aan de voorkant en drie in de klokkenverdieping aan alle vier zijden;
  - een achtzijdige naaldspits tot NAP +50,6, met een opgezette voet: de hoeken van de toren lopen tot +33,0 tegen de spits op.

## Vervangen panden

Het model vervangt het BAG-pand `0236100000007976` (bouwjaar 1877): schip, koor, kapellen en toren liggen samen in dat pand. Tegen de westgevel staat het aanbouwpand `0236100000022888`, ook met bouwjaar 1877. Het heeft een eigen topgevel aan de Voorstraat en blijft als PDOK-pand staan; de 3D BAG geeft het een dak tot NAP +12,1. De pastorie aan de oostkant (`0236100000008074`) heeft in de 3D BAG NAP +17,6 en in het AHN 17,7, en blijft ook staan.

## Geschat en weggelaten

**Geschat:**

- de geledingen van de toren: de eerste op NAP +16,0, de tweede rond +24 en de goot op +30,9. Deze komen uit de verhoudingen op de RCE-foto's van 1966 en de foto's van 2003 tot 2021, getoetst aan de AHN-omhullende (die krimpt vanaf NAP +31).
- de spitshoogte: het AHN meet NAP +50,13 op het raster van 0,5 m; het model neemt +50,6. De halve breedte van de spits volgt de omhullende (2,0 m op 36 m, 1,33 m op 40 m, 0,78 m op 44 m).
- de dakruiter: het AHN meet NAP +26,9 en het spitsje valt tussen de punten door. De maten komen van de foto van 1966.
- de vensters, nissen en steunberen: positie en maat van de foto's. De steunberen aan de westzijde zijn aangenomen gelijk aan die aan de oostzijde, waar het AHN ze op u = 5,05, 10,15, 15,25 en 20,35 ziet.
- de goten van de kapellen: het AHN ziet de randen van die kleine daken slecht; het model zit hooguit 1 m boven de punten op de sluiting.

**Weggelaten:**

- de kruizen op de spits, de dakruiter en de koorsluiting: dunner dan 0,9 m;
- het maaswerk in de vensters, de getande gevelranden (vlechtingen) en de waterlijsten: minder dan 0,3 m reliëf;
- de open galmgaten van de dakruiter: dicht gemodelleerd;
- een kleine dakkapel op het koordak (foto 1966): die staat niet in het AHN en is kleiner dan 1 m.

## Controle

- Eén gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (30 naar 29 gebouwen). De voet ligt mediaan 0,64 m onder het PDOK-maaiveld (min 0,52, max 0,95).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Beesd,_Voorstraat_21_-_Kruisverheffing>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/16471>
- Wikidata: <https://www.wikidata.org/wiki/Q17374051>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Heilige-Kruisverheffingskerk,_Beesd>
- RCE-foto's: <https://commons.wikimedia.org/wiki/File:Exterieur_-_Beesd_-_20029777_-_RCE.jpg> en <https://commons.wikimedia.org/wiki/File:Exterieur_met_pastorie_-_Beesd_-_20029779_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/47779741>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000007976>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
