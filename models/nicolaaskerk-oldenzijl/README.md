# Nicolaaskerk (Oldenzijl)

De hervormde Nicolaaskerk in Oldenzijl (rijksmonument 21321) staat op het omheinde kerkhof op de wierde en is eigendom van de Stichting Oude Groninger Kerken. Het is een romanogotisch bakstenen zaalkerkje uit de eerste helft van de dertiende eeuw. Het register noemt een "inspringende halfronde sluiting", uitwendig versierd met twee nissengeledingen.

- De vrijstaande toren is in 1829 gesloopt.
- Sinds 1683 hangt de klok in een houten dakruiter op de westelijke nok.
- De apsis geldt als een uitstekend voorbeeld van middeleeuwse siermetselkunst, met Rijnlandse invloed.

De BAG noemt 1200 als bouwjaar.

## Bestanden

- `nicolaaskerk-oldenzijl.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `nicolaaskerk-oldenzijl.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `nicolaaskerk-oldenzijl-1-1000.stl` en `nicolaaskerk-oldenzijl-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-nicolaaskerk-oldenzijl.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (243193,0; 601581,0), op de nok van het schip, halverwege tussen de west- en de oostgevel. Hij ligt op NAP +2,35 m, het maaiveld van het kerkhof rondom (AHN-DTM 2,32 tot 2,43 binnen 6 m van de muren; de wierde loopt pas verder weg af).

- Lokale +X loopt langs de nok naar het oosten, 4,3 graden ten noorden van oost (xAxis 0,997185; 0,074979). De nok ligt in het AHN-DSM over 14 m binnen 0,2 m op die lijn.
- Lokale +Y wijst naar het noorden. De apsis staat op +X, de dakruiter op -X.
- `groundOffsetMetres` is -0,5. Met -0,3 lag de voet in de exportcontrole maar 0,37 m (mediaan) onder het PDOK-maaiveld; het PDOK-terrein onder de kerk ligt iets hoger dan het kerkhof eromheen.

Het model vervangt BAG-pand 1651100000011753; dat is het enige pand op het kerkhof.

De twaalf maaiveldpunten liggen 0,7 m buiten de langsgevels (vijf langs elke kant) en voor de west- en oostgevel.

## Onderdelen

- **Schip**: BAG-contour, 19,0 m lang en 8,8 m breed. De westgevel staat 2 graden scheef op de as, zoals in de BAG.
- **Dak**: zadeldak met vlakken van 49,2 graden (1,16 m per m, AHN-vlakfit) en de nok op NAP +15,12 m.
  - Vanaf 3,9 m uit de nok knikt het dak naar 0,65 m per m (opschieter, in het DSM zichtbaar).
  - Goten 0,5 m buiten de muren op NAP +9,9, op een kraag van 45 graden.
- **Topgevels**: west en oost 0,3 m boven het dakvlak.
- **Schouderstukken**: de hoeklisenen van de oostgevel lopen tot NAP +11,1 door, 1 m boven de goot.
- **Langsgevels**, zuid en noord gelijk:
  - vier hooggeplaatste rondboogvensters in een verdiepte omlijsting;
  - een spitsboogportaal onder het tweede venster van west;
  - een rond venster vlak bij de oostgevel.
- **Westgevel**: een klein venster midden in de gevel.
- **Apsis**: halfrond, straal 4,0 m (BAG), ingesprongen ten opzichte van het schip.
  - Kegeldak van 45 graden (DSM-fit) met de top tegen de oostgevel op NAP +13,1 en de goot 0,45 m buiten de muur op NAP +8,65, op een kraag van 45 graden.
  - Vijf grote blinde bogen, met vensters in de tweede en vierde.
- **Dakruiter** op de westelijke nok:
  - vierkante voet van 2,0 m tot NAP +16,35 met een lijst;
  - achtkante lantaarn tot NAP +18,0 met een lijst tot NAP +18,2 (de 3D BAG heeft daar een vlak van 4,7 m²);
  - achtkante naaldspits tot NAP +22,6.

## Geschat en weggelaten

De contouren komen uit de BAG. Met het AHN-DSM (0,5 m) zijn bepaald:

- de nok, de dakhelling en de knik bij de goot;
- de as van het gebouw;
- het kegeldak en de goothoogte van de apsis;
- de positie en de hoogtes van de dakruiter.

Uit foto's geschat zijn:

- de plaats en maten van de vensters, portalen, ronde vensters en blinde bogen;
- de schouderstukken;
- de verdeling van de dakruiter over voet, lantaarn en spits. De top van de spits ligt in het DSM op NAP +22,35; de foto's geven een iets hogere naald.

De blinde bogen van de apsis en de vensterbogen zijn rond in het echt en hier als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar zijn. De lantaarn is open in het echt en hier dicht.

Weggelaten op 1:1000:

- de twee rondboogfriezen van de apsis en de lisenen in de langsgevels (minder dan 0,3 m reliëf);
- de stijlen van de lantaarn, de wijzerplaat, de bol en de haan;
- de kleine schoorsteen en de dakramen;
- het kleine vierkante venster naast het zuidportaal;
- de grafstenen en het hek op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 7 PDOK-gebouwen in de uitsnede, zonder 8.

De voet ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,49, max 0,67).

## Bronnen

- [3D BAG pand 1651100000011753](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000011753) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, dakvlakken en de dakruiter.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de apsis, de dakruiter en het maaiveld.
- [Rijksmonument 21321](https://monumentenregister.cultureelerfgoed.nl/monumenten/21321).
- [Wikipedia: Nicolaaskerk (Oldenzijl)](https://nl.wikipedia.org/wiki/Nicolaaskerk_(Oldenzijl)): de bouwgeschiedenis.
- [Wikimedia Commons: Nicolaaskerk Oldenzijl](https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_Oldenzijl): foto's van alle kanten, waaronder RCE-opnamen.
