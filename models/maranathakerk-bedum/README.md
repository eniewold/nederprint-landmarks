# Maranathakerk (Bedum)

De Maranathakerk aan de Grotestraat 33 in Bedum is gebouwd als Gereformeerde Kerk (de Oosterkerk) en in 1878 in gebruik genomen, naar een ontwerp van H. Wind in neostijl. Het is een kruiskerk met een breed schip, een vierkante geveltoren met een slanke achtkante naaldspits aan de noordkant en hoekpilasters die boven de goten uitsteken. De kerk is uitgebreid in 1916 en 1966 en opnieuw verbouwd in 2000. Na 1966 kreeg ze de naam Maranathakerk. Uit die latere bouwfasen komen de ronde zaal met kegeldak aan de zuidkant, de platte aanbouwen aan de westkant en de lage aanbouw met lessenaarsdak voor de oostvleugel. De kerk is geen monument.

## Bestanden

- `maranathakerk-bedum.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `maranathakerk-bedum.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `maranathakerk-bedum-1-1000.stl` en `maranathakerk-bedum-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-maranathakerk-bedum.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (236090,45; 591168,2), op de kruising van schip en dwarsschip. Lokale +X loopt dwars op het schip naar het oosten, 9,5 graden ten noorden van oost (xAxis 0,986286; 0,165048). Die richting is gemeten langs de gevels van de BAG-contour en langs de nokken in de 3D BAG. +Y loopt langs het schip naar de toren in het noorden. z = 0 ligt op het maaiveld NAP -0,22 m, op het plein voor de ronde zaal. Dat is het laagste van de elf maaiveldpunten, die 0,5 tot 1 m buiten de gevels liggen. Het maaiveld loopt naar de voorgevel 0,85 m op, daarom zakt het model maar 0,2 m (`groundOffsetMetres`). De vlakke modelvoet ligt 0,3 m onder z = 0. Het model is 31,3 bij 39,9 m inclusief de aanbouwen. Het vervangt BAG-pand 0005100000005908.

## Onderdelen

- **Schip**: 13,8 bij 26,2 m onder een zadeldak van 37 graden. De goot ligt op NAP +10,9 m, de nok op NAP +16,15 m. Het overstek is 0,3 m, met een kraag van 55 graden. Er zijn twee schoorstenen van 0,9 m op de nok (AHN-pieken).
- **Dwarsschip**: een zadeldak met de nok op NAP +13,75 m en de goten op NAP +10,95 m. Aan de oostkant staat een volle vleugel van 6,3 m uit het schip met een topgevel. Daarin zitten twee rijen rondboogvensters, onder en boven de galerij. Aan de westkant staat een ondiepe arm van 1,0 m met twee hoge vensters boven de westaanbouw.
- **Geveltoren**: 4,37 bij 4,52 m, 2,4 m vóór de voorgevel, met hoekberen aan de voorkant (afzaat van 45 graden). Hij heeft een deur, een venster, een ruitvormige wijzerplaat en galmgaten als nissen. De kroonlijst ligt op NAP +17,8 m. Daarop staan vier wimbergen tot NAP +19,8 m, vier hoekpinakels en een achtkante naaldspits tot NAP +33,0 m.
- **Hoekpilasters**: op de hoeken van de voorgevel, de zuidgevel van het schip en de oostvleugel. Ze steken tot NAP +12,0 m uit, met een piramidekapje. Tegen de westgevel van het schip staat een steunbeer.
- **Ronde zaal**: een cilinder met een straal van 6,53 m (BAG), met de muur tot NAP +6,5 m. Een metalen boeiboord loopt tot NAP +7,0 m, het kegeldak van 39 graden tot NAP +12,45 m (AHN). Rondom de zuidkant zitten zes hoge vensters. Het dak tussen kegel en schip heeft dezelfde helling. Aan de oostkant zit een glazen strook met de ingang.
- **Aanbouwen**: aan de westkant platte daken op NAP +3,8 en +3,3 m (3D BAG). Voor de oostvleugel staat een lage aanbouw met een lessenaarsdak van NAP +9,0 naar +7,4 m (29 graden) en schilden aan de kopse kanten. Daarin zitten een glazen pui en drie vensters op de verdieping.

## Geschat en weggelaten

De contour komt uit de BAG. Nokken, goten, dakhellingen, de kegel en de aanbouwen komen uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m). Het hoogste DSM-punt van de spits is NAP +32,6 m; de top op NAP +33,0 m is iets hoger geschat. Uit foto's (Reliwiki, gereformeerdekerken.info) geschat zijn: de vorm van de torenbekroning (wimbergen, pinakels, kroonlijst), de grootte van de spitsvoet, de hoogte en de kapjes van de hoekpilasters, de hoekberen van de toren, en de plaats en maat van vensters, deuren en wijzerplaat. Ook de vensters in de westarm en de schilden van de lage oostaanbouw zijn geschat. Tussen de kegel en de zuidgevel van het schip ziet het DSM een glazen strook (geen data); die is dicht gemodelleerd met de kegelhelling. De westgevel van het schip loopt in de 3D BAG ten zuiden van het dwarsschip iets scheef naar buiten. De westaanbouw sluit daarom recht aan op de schipgevel. Rondbogen zijn als spitse nis van 51 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000: de windvaan en het kruis op de spits, de lijsten en het metselwerk in de gevels, goten en hemelwaterafvoeren, de trappen en hellingbaan bij de oostingang, en het schuurtje tegen de westkant (BAG-pand 1966100000028389, geen 3D BAG-reconstructie).

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (geen toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Het PDOK-pand is weg (21 tegen 22 PDOK-gebouwen). De voet ligt mediaan 0,84 m onder het PDOK-maaiveld (min 0,35, max 1,02). Kijk op de kaart vooral na of de voorgevel en de toren niet te diep in het oplopende maaiveld aan de Grotestraat zakken, en of de spitshoogte klopt.

## Bronnen

- [3D BAG pand 0005100000005908](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000005908): maaiveld en dakvlakken.
- [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nokken, goten, kegel, spits en maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvorm en glazen strook.
- [Reliwiki: Bedum, Grotestraat 33 - Maranathakerk](https://reliwiki.nl/index.php/Bedum,_Grotestraat_33_-_Maranathakerk): naam, architect, bouw- en verbouwjaren; foto's van de zuidoostkant en een oude ansichtkaart van de voorgevel.
- [gereformeerdekerken.info (2025)](https://gereformeerdekerken.info/2025/09/02/verbouwplannen-voor-maranathakerk-bedum/): recente foto van de zuidoostkant.
- [OpenStreetMap way 270480254](https://www.openstreetmap.org/way/270480254).
