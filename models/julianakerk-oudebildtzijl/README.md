# Julianakerk (Oudebildtzijl)

De Julianakerk aan de Dominee Schuilingstraat 6 in Oudebildtzijl (Ouwe-Syl, gemeente Waadhoeke), rijksmonument 46547. Het is een doopsgezinde vermaning uit 1806, in 1860 vergroot. In 1906 kwam de pastorie ervoor, met daarop de houten Julianatoren; de Julianaklok hangt er sinds 1909. De kerk is sinds 1997 buiten gebruik als kerk en hoort nu bij bezoekerscentrum en logement De Aerden Plaats. De BAG geeft bouwjaar 1910.

De vermaning is een bakstenen zaal met rondboogvensters en een oculus onder een pannen schilddak. De pastorie heeft een mansardekap met een plat dak en een middenrisaliet. Op die risaliet staat de toren met uurwerk, omgang, open klokkenkamer en een ingesnoerde naaldspits.

## Bestanden

- `julianakerk-oudebildtzijl.glb`: één node `building:kerk`, meters, Y omhoog.
- `julianakerk-oudebildtzijl.json`: catalogusitem.
- `julianakerk-oudebildtzijl-1-1000.stl` en `julianakerk-oudebildtzijl-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 177045,67, 590526,12: op de torenas, op NAP +3,35. Het AHN (dtm_05m) geeft aan de straat 3,5 tot 3,6, langs de zijkanten 3,3 tot 3,4 en achter de kerk 3,0 tot 3,1.

De X-as loopt langs de kerk van de straat naar achteren: 69,3 graden in RD. Die richting komt uit de langsgevels van het BAG-pand (68,3 tot 70,0 graden) en de nok in de 3D BAG. +Y wijst naar het west-noordwesten.

## Onderdelen

- **Pastorie** van 6,27 × 9,78 m (BAG) met een **mansardekap**:
  - plat dak op NAP +10,75 en mansardevlakken met helling 2,0 (63 graden) vanaf de dakvoet op NAP +7,8. De 3D BAG geeft 1,93 tot 2,03;
  - aan de westkant loopt de gevel tussen 1,5 en 4,2 m achter de voorgevel recht door tot het platte dak, met een kroonlijst, een venster en een schoorsteen tot NAP +11,85;
  - een witte kroonlijst op de dakvoet met 0,3 m overstek op een kraag van 45 graden;
  - een **middenrisaliet** van 3,0 m breed en 0,15 m voor de gevel, tot een kroonlijst op NAP +10,85. Daarin de deur met bovenlicht en daarboven twee rondboogvensters;
  - twee vensters per vleugel in de voorgevel.
- **Gang** tussen pastorie en vermaning aan de oostkant, plat tot NAP +6,6, met een dubbele deur naar de straat.
- **Vermaning** van 15,2 × 7,25 m met een **schilddak** uit de 3D BAG (LoD2.2), gecontroleerd in het AHN-DSM:
  - nok op NAP +12,6, zijvlakken met helling 1,30 (52 graden);
  - achterschild met helling 1,77 en een klein voorschild dat boven het platte dak van de pastorie uitsteekt;
  - muren tot NAP +7,55 en een bakgoot 0,3 m buiten de gevels tot NAP +7,8, op een kraag van 45 graden;
  - rondboogvensters van 1,6 m: drie in elke langsgevel en twee in de achtergevel; in de westgevel ook een deur en een achtkant oculus.
- **Julianatoren** op de risaliet:
  - bakstenen voet tot NAP +11,65;
  - uurwerkgeleding van 2,6 m tot 13,0, met een kroonlijst van 3,1 m tot 13,3 (3D BAG: plat vlak van 3,1 × 3,1 m op 13,26);
  - omgang met een dichte balustrade van 2,9 m tot 14,3 (DSM 14,5 tot 15,1);
  - klokkenkamer van 2,2 m met twee rondbogen per zijde, tot een kroonlijst van 2,8 m op NAP +16,3 (DSM 16,2 tot 16,6);
  - ingesnoerde naaldspits: vierkant op de lijst, via ingesnoerde hoeken naar een achtkant op 17,2 en een naald tot NAP +21,6 inclusief de bol.
- **Vensters en deuren** als blinde nissen van 0,3 tot 0,45 m diep met een top van 45 graden.

## Geschat en weggelaten

**Geschat:**

- de toren boven het dak, uit de verhoudingen op de foto's: de voet, de uurwerkgeleding, de omgang, de klokkenkamer en de spits. Kroonlijsten en de omgang zijn gecontroleerd in het DSM. De spitstop op NAP +21,6 komt uit de foto's; het DSM vangt 23,2 op één pixel, de windvaan;
- de westgevel van de pastorie (opgaande muur, venster en schoorsteen): uit de 3D BAG, het DSM en de foto uit 2023;
- de plaats en maat van alle vensters, deuren en de oculus, uit foto's. De oostgevel van de vermaning is maar half gefotografeerd; daar zijn de vensters gelijk aan de westgevel aangenomen;
- de hoogte van de dakvoet en de kroonlijst van de pastorie, uit de 3D BAG en de foto's.

**Weggelaten:**

- de open balustrade van de omgang: die is een dichte borstwering geworden;
- de wijzerplaten, de pinakels, de bol, het kruis en de windvaan, de pilasters en de lijstwerken van de toren, de segmentbogen boven de vensters en het dakraam in de mansardekap: minder dan 0,9 m of minder dan 0,3 m reliëf;
- het lage tuinmuurtje voor de pastorie: 0,45 m dik, te dun voor 1:1000;
- de regenpijpen en de goten op klossen.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 37 tegen 38 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,23 tot 0,96 m boven de voet, mediaan 0,81. Het terrein loopt van de straat naar achteren 0,5 m af; daarom staat `groundOffsetMetres` op -0,1. De maaiveldpunten liggen voor de pastorie, langs de westgevel, langs de oostgevel van de vermaning en achter de kerk.

De buurpanden (BAG 0063100000007400 aan de oostkant en 0063100000006919 aan de westkant) blijven als PDOK-pand staan.

## Bronnen

- [Reliwiki: Oudebildtzijl, Dominee Schuilingstraat 6 - Julianakerk](https://reliwiki.nl/index.php/Oudebildtzijl,_Dominee_Schuilingstraat_6_-_Julianakerk_(1806_-_1997))
- [Rijksmonumentenregister 46547](https://monumentenregister.cultureelerfgoed.nl/monumenten/46547)
- Foto's op Wikimedia Commons ([Category:Julianakerk, Oudebildtzijl](https://commons.wikimedia.org/wiki/Category:Julianakerk,_Oudebildtzijl)):
  - 2023 Aldebiltsyl, Julianatsjerke.jpg
  - Doopsgezinde kerk Oudebildtzijl.JPG
  - De Julianakerk in Oudebildtzijl.jpg
  - de RCE-opnamen Exterieur VOORGEVEL (20268176), LINKERZIJGEVEL (20268181), ACHTER GEVEL (20268186), TOREN (20268197) en Overzicht/Voorzijde (20178519, 20178520)
  - Doopsgezinde Vermaning in Oude Bildtzijl, 1989 (signatuur 69258 tot 69260)
- [OpenStreetMap way 302679548](https://www.openstreetmap.org/way/302679548)
- BAG-pand 0063100000006922 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000006922)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
