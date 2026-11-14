# Oude Kerk (Ermelo)

Oude Kerk aan de Putterweg in Ermelo (rijksmonument 15365), een van de oudste kerken op de Veluwe: een eenbeukige, laatgotische dorpskerk met een romaanse tufstenen westtoren van omstreeks 1200 (boogfriezen, gekoppelde nissen, galmgaten met deelzuiltjes en een forse, ingesnoerde naaldspits), een schip met romaanse kern dat in de 15e eeuw is verhoogd, en een lager en smaller, driezijdig gesloten koor. Bij de restauratie van 1970-1973 zijn de aanbouwen afgebroken; aan de noordkant loopt een overdekte gang naar kerkcentrum De Hoeve. Maaiveld circa NAP +16,0 m, nok van het schip NAP +33,85 m, goot van de toren NAP +37,9 m en spits NAP +56,1 m.

- `oude-kerk-ermelo.glb` en `oude-kerk-ermelo.json`: het landmarkmodel en het catalogusitem.
- `oude-kerk-ermelo-1-100.stl` en `oude-kerk-ermelo-1-1000.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

Het model is gebouwd in een eigen stelsel langs de zuidgevel van het schip, 3,6 graden boven oost in RD (BAG-gevels 3,6-3,7 graden, nok in het AHN 4,0). Het AHN legt nokken, goten en toren 0,22 m zuidelijker dan de BAG-contour; het model volgt het AHN. De oorsprong ligt midden in het schip op het maaiveld (RD 171638,39 / 479059,67), X wijst naar het koor (oost) en Y naar het noorden. De onderkant ligt 1,0 m onder het maaiveld, want het terrein loopt op van NAP +15,9 bij de toren tot +16,9 ten noordoosten van het koor; `groundOffsetMetres` is -0,3 en twaalf `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels rondom.

## Onderdelen

Eén gesloten solid (`building:kerk`, genus 0):

- Westtoren van 7,6 x 8,25 m tot de goot op NAP +37,9 met een kraag onder de overstekende dakvoet; de ingesnoerde spits als een flauwe vierkante voet waaruit een achtkante naald oprijst tot NAP +56,1.
- Schip onder een zadeldak van 53 graden (nok NAP +33,85, goten +25,6), oostgevel met een opstaande rand en een schoorsteenvormig blok op de top.
- Koor onder een zadeldak van 51,5 graden (nok NAP +28,43, goten +24,0) met een driezijdige sluiting als halve achthoek en schilden door het nokeinde.
- Steunberen met een versnijding en een schuine kap: vijf aan de zuid- en vijf aan de noordzijde van het schip, één naar het oosten op de zuidoosthoek, twee langs het koor en vier diagonaal op de hoeken van de sluiting.
- De overdekte gang naar De Hoeve aan de noordkant als dicht blok onder een zadeldakje.
- Rondboogportaal, drie spaarbogen op de west-, zuid- en noordgevel van de toren, gekoppelde nissen en galmgaten, hoge spitsboogvensters in het schip en vensters in het koor als blinde nissen van 0,3 tot 0,5 m diep.

## Geschat en weggelaten

Plattegrond uit de BAG, hoogtes en dakhellingen uit het AHN en de 3D BAG. De overgang van de vierkante spitsvoet naar de achtkante naald (apothema 3,6 m op NAP +39,0), de top van de spits (AHN 55,1 op 0,3 m naast de as, met de naaldhelling doorgetrokken tot 56,1), de hoogtes van de geledingen van de toren, de vorm van de steunberen en de plaats en grootte van vensters en nissen zijn geschat uit foto's. De gang is in het echt open tussen houten stijlen en volgt het AHN, dat hem breder en recht laat zien, niet de schuine BAG-strook. Boogfriezen, lisenen, deelzuiltjes, wijzerplaten, bol, kruis en haan zijn kleiner dan 0,9 m en weggelaten.

## Controle

De generator meldt één component met genus 0. In een 1:1000-export met overhangsteun van 45 graden is het PDOK-pand vervangen (29 in plaats van 30 PDOK-gebouwen) en staat de voet 0,45 tot 1,2 m (mediaan 0,58 m) in het PDOK-maaiveld.

## Bronnen

- Rijksmonumentenregister 15365 en Reliwiki (Ermelo, Kerkbrink 1 - Oude Kerk); Wikipedia (Oude Kerk (Ermelo)); Wikidata Q17372746; OpenStreetMap way 285528739.
- Foto's op Wikimedia Commons, categorie Oude Kerk (Ermelo), onder meer de RCE-opnamen van de westzijde, de zuidoostgevel en de noordoostzijde.
- BAG-WFS en 3D BAG (pand 0233100000015589), AHN-WCS (dsm_05m, dtm_05m) en de PDOK-luchtfoto.
