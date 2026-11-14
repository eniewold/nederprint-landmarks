# Doopsgezinde Kerk (Sneek)

Doopsgezinde kerk aan de Singel 28 in Sneek. De kerk werd in 1841-1842 gebouwd naar plannen van P.J. Rollema, op de plek van een kerk uit 1654. Het is rijksmonument 34067; in de BAG staat 1856 als bouwjaar. Het is een neoclassicistische bakstenen zaalkerk onder een afgeplat schilddak. Binnen heeft de kerk een halfronde sluiting, die buiten als afgeronde oosthoeken te zien is. Aan de Singel (west) staat een gepleisterde frontpartij met vier pilasters, een hoofdgestel en een driehoekig fronton met oculus. Aan de oostkant staat een lagere achterbouw van twee lagen onder een eigen afgeplat schilddak. In 2022 is de kerk verkocht om er woningen in te maken.

## Bestanden

- `doopsgezinde-kerk-sneek.glb`: één node `building:kerk`, meters, Y omhoog.
- `doopsgezinde-kerk-sneek.json`: catalogusitem, met `groundSamplePoints` rondom de gevels.
- `doopsgezinde-kerk-sneek-1-1000.stl` en `doopsgezinde-kerk-sneek-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 173505,04, 560522,82, op maaiveld (AHN-maaiveld circa NAP +0,80 m) op de as van het schip. De X-as loopt langs die as, van de frontpartij in het westen naar de achterbouw in het oosten. Hij staat op -7,9 graden in RD, gemeten aan de randen van het platte dak en de zijmuren in de 3D BAG. +Y wijst naar het noorden. De onderkant ligt 0,3 m onder maaiveld (`groundOffsetMetres` -0,3).

## Onderdelen

- **Schip** op de BAG-contour, 15,54 m breed. De oosthoeken zijn cirkelbogen met een straal van 5,8 m (fit op de BAG-punten binnen 3 cm) die op de achterbouw aansluiten.
- **Schipdak**: een afgeplat schilddak. Elk dakvlak is een planvergelijking vanaf de eigen muur, met een helling van 1,08 (47 graden, 3D BAG). Boven de bogen ontstaan zo kegelvormige facetten.
  - De goot ligt op +9,45 m (NAP +10,25).
  - Het platte dak ligt op +15,4 m (NAP +16,2), uit het AHN-DSM en de 3D BAG.
  - Een kroonlijst van 0,3 m loopt rondom, op een kraag van 45 graden.
- **Frontpartij** van 9,67 × 3,03 m:
  - vier pilasters van 1,0 m die 0,2 m uitsteken, tot +8,3 m;
  - een stenen plint van 1,2 m;
  - een hoofdgestel dat 0,27 m uitsteekt, op een kraag van 45 graden, tot +10,11 m;
  - een fronton met een dak van 22 graden erachter (3D BAG), tot +12,15 m (NAP +12,95). Het dak verdwijnt in het westschild van het schip.
- **Achterbouw** van 5,65 × 10,1 m:
  - goot op +9,55 m (NAP +10,35);
  - dakvlakken van 0,95 (44 graden);
  - een plat dak op +12,3 m (NAP +13,1), dat in het oostschild van het schip overgaat.
- **Vensters en deuren als blinde nissen** met een top van 45 graden:
  - vier hoge spitsboogvensters in elke zijmuur;
  - één spitsboogvenster in elke afgeronde hoek;
  - in de frontpartij de deur met bovenlicht en het grote rondboogvenster, en het oculus als ruit in het fronton;
  - in de achtergevel vier rondboogvensters beneden en twee lunetten boven;
  - in de noord- en zuidgevel van de achterbouw één lunet en één venster.

## Geschat en weggelaten

**Geschat:**

- de maten van de frontpartij (pilasters, plint, hoofdgestel, deur, vensters, oculus), uit de frontale foto's, geschaald op de BAG-breedte en de AHN-nokhoogte;
- het aantal en de plaats van de vensters in de zijmuren (vier per kant, gelijk verdeeld) en in de achterbouw, uit schuine foto's;
- de oostgoot van de achterbouw: gelijk gehouden aan de zijgoten (3D BAG: 0,3 m hoger).

**Weggelaten:**

- de witte waterlijsten en banden op de gevels (geen volume) en de tandlijsten onder de kroonlijsten;
- de lichtkoepel en de ontluchtingen op het platte dak (kleiner dan 0,9 m);
- het hek en de stoeppalen voor de kerk (leuningwerk);
- een uitsprong van 0,7 m aan de zuidkant van de frontpartij (BAG-contour, kleiner dan 0,9 m).
- De Mennozaal ten noorden van de achterbouw, met een veelhoekig piramidedak, is een eigen BAG-pand en staat niet in het model.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (48 tegen 49 gebouwen). De voet staat op het maaiveld: het PDOK-maaiveld binnen de muren ligt 0,31 tot 0,69 m boven de voet, mediaan 0,50.

## Bronnen

- [Reliwiki: Sneek, Singel 28 - Doopsgezinde Kerk](https://reliwiki.nl/index.php/Sneek,_Singel_28_-_Doopsgezinde_Kerk), met foto's van alle gevels (2010) en de monumentomschrijving
- [Rijksmonumentenregister 34067](https://monumentenregister.cultureelerfgoed.nl/monumenten/34067)
- [OpenStreetMap way 285831719](https://www.openstreetmap.org/way/285831719)
- BAG-pand 0091100000016715 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0091100000016715)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
