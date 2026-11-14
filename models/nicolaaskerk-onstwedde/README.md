# Nicolaaskerk (Onstwedde)

De hervormde Nicolaaskerk in Onstwedde (rijksmonument 34169) staat op het kerkhof aan de Kerklaan. Het is een gotische zaalkerk van omstreeks 1500: vier traveeën lang, met een veelhoekige oostsluiting en steunberen tussen hoge spitsboogvensters. De kerk is gebouwd tegen een minstens anderhalve eeuw oudere, zware bakstenen toren met een gemetselde spits, de "Juffertoren" van 41,2 m.

- Het ingangsportaal aan de noordzijde dateert uit 1713.
- De spits is iets gedraaid, waardoor de toren scheef lijkt te staan.
- De BAG noemt 1300 als bouwjaar; dat is het jaar van de toren, niet van het schip.

## Bestanden

- `nicolaaskerk-onstwedde.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `nicolaaskerk-onstwedde.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `nicolaaskerk-onstwedde-1-1000.stl` en `nicolaaskerk-onstwedde-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-nicolaaskerk-onstwedde.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (266178,60; 561687,86), op de nok van het schip, ongeveer halverwege tussen de toren en de oostsluiting. Hij ligt op NAP +5,35 m, het maaiveld rond de kerk. Volgens AHN-DTM ligt dat aan de zuid- en westzijde op 5,0 tot 5,4 m en aan de noordzijde op 5,6 tot 5,8 m.

- Lokale +X loopt langs de nok naar het oosten, 18,0 graden ten noorden van oost (xAxis 0,951057; 0,309017). Bij die hoek lopen beide BAG-langsgevels binnen 0,05 m evenwijdig, en de nok van de 3D BAG ligt op de as.
- Lokale +Y wijst naar het noorden. De toren staat op -X, de oostsluiting op +X.
- `groundOffsetMetres` is -0,1. Met -0,3 lag de voet in de exportcontrole mediaan 0,98 m onder het PDOK-maaiveld, omdat de noordzijde hoger ligt dan de zuidzijde.

Het model vervangt BAG-pand 0037100000013689. Kerk en toren vallen samen in dat ene pand; er staat geen ander pand op het kerkhof. In de PDOK-reconstructie ontbreekt de toren: het pand is daar één zaalkerk met een topgevel op de plek van de toren.

De twaalf maaiveldpunten liggen 0,7 m buiten de muren:

- tussen de steunberen langs beide langsgevels;
- voor de zuidaanbouw en de consistoriekamer;
- voor het noordportaal;
- voor de toren en de oostsluiting.

## Onderdelen

- **Schip**: de langsgevels komen uit de BAG, 11,14 m uit elkaar. De sluiting is driezijdig: twee schuine zijden en een oostzijde.
- **Dak**: zadeldak met vlakken van 50 graden (1,19 m per m, 3D BAG) en de nok op NAP +21,9.
  - De goot ligt tegen de langsmuren op NAP +15,27, met een gootlijst 0,5 m buiten de muren op een kraag van 45 graden.
  - Boven de sluiting walmt het dak af. De schuine vlakken lopen 1,53 m per m (3D BAG), het oostvlak 2,0 m per m (AHN).
  - Op het oostvlak zit een dakluik met een eigen zadeldakje.
- **Steunberen**: acht tussen de traveeën, met plaats, breedte en diepte uit de BAG. Daarnaast staan er vijf schuin op de hoeken: twee tegen de toren, één op de noordoosthoek en twee aan de oostzijde van de sluiting. Hun bovenkant loopt af van NAP +14,4 tegen de muur naar +13,0 aan de buitenkant.
- **Vensters**: hoge spitsboogvensters als nissen van 1,6 m breed, 2,1 tot 7,9 m boven maaiveld.
  - Noordzijde: vier vensters, geen in de travee met het portaal.
  - Zuidzijde: drie vensters, en in de eerste travee een dichtgezette deur met een korter venster erboven.
  - Sluiting: één venster in elk van de drie zijden.
- **Noordportaal (1713)**: 3,9 m breed, nok haaks op het schip op NAP +10,5 en goten op +8,4. De zijgoten liggen op een kraag van 45 graden. De topgevel staat 0,3 m boven het dak, met een deurnis erin.
- **Consistoriekamer** aan de zuidoostzijde: 4,6 bij 9,0 m, nok haaks op het schip op NAP +10,75 en goten op +8,6 met 0,35 m overstek. In de zuidelijke topgevel zitten een deur en een venster, met een schoorsteen tot NAP +11,7.
- **Plat aanbouwsel** aan de zuidzijde tussen twee steunberen: 6,4 bij 3,0 m, plat dak op NAP +7,37 (3D BAG).
- **Toren**:
  - Romp van 8,9 bij 9,5 m (AHN-omhullende) tot de muurkroon op NAP +27,6. De onderste 7,8 m vormen een plint die 0,2 m dikker is.
  - Galmgaten van 1,5 m breed in de west-, noord- en zuidgevel. Kleine vensters op 7 tot 9 m, een laag venster in de westgevel, de deur in de noordgevel en de wijzerplaat boven het noordelijke galmgat.
- **Spits**:
  - Een flauwe voet steekt 0,25 m over de muurkroon, op een kraag van 45 graden, en loopt op tot NAP +30,6 bij een vierkant van 7,2 m.
  - Daarboven staat de steile spits (4,5 m per m in het DSM). Die gaat met naaldvormige overgangen van vierkant naar achtkant en eindigt op NAP +46,8.

## Geschat en weggelaten

De contouren komen uit de BAG. De 3D BAG en het AHN-DSM (0,5 m) gaven:

- de as;
- de nok, de dakhellingen en de goothoogtes van schip en sluiting;
- de nokken en goten van het portaal en de consistoriekamer;
- de hoogte van de aanbouw;
- de omhullende van de toren, de muurkroon en de helling en top van de spits.

De oostgevel staat in de BAG op u = 16,97. Het DSM ziet de goot van het oostvlak pas op u = 18,0 (NAP +15,3). Daarom staat de oostzijde in het model op u = 17,5, met 0,5 m overstek.

Uit RCE-foto's en recente foto's op Wikimedia Commons geschat zijn:

- de plaats en maten van vensters, deuren, galmgaten en de wijzerplaat;
- de torenplint;
- de hoogte waarop de spits van vierkant naar achtkant overgaat (NAP +36);
- de steunbeerkappen;
- het dakluik op het oostvlak. Dat staat op RCE-foto's, en het DSM heeft daar een piek.
- de schoorsteen van de consistoriekamer. Die staat op een foto uit 2019, en het DSM heeft daar een piek tot NAP +11,2.

De top van de spits volgt Wikipedia (41,2 m). Het DSM ziet de haan op NAP +49,0. De spitsboogvensters en de rondboogvormige galmgaten zijn als nissen met een spitse top van 50 graden gemodelleerd, zodat ze printbaar zijn.

Weggelaten op 1:1000:

- de draaiing van de spits;
- de haan en de makelaar;
- de muizentandlijst onder de spits;
- de kleine versnijdingen van de steunberen;
- de ankers en de gedenkstenen boven de portaaldeur;
- de bliksemafleider;
- het hek, de grafstenen en de hagen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten. Op 1:1000 controleert hij ook het volume en de doorsneden na de overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 0 PDOK-gebouwen in de uitsnede, zonder 1.

De voet ligt mediaan 0,78 m onder het PDOK-maaiveld (min 0,43, max 1,07).

## Bronnen

- [3D BAG pand 0037100000013689](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000013689) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren, de spits en het maaiveld.
- [Rijksmonument 34169](https://monumentenregister.cultureelerfgoed.nl/monumenten/34169).
- [Wikipedia: Nicolaaskerk (Onstwedde)](https://nl.wikipedia.org/wiki/Nicolaaskerk_(Onstwedde)): de bouwgeschiedenis, de torenhoogte en het portaal.
- [Wikimedia Commons: Nicolaaskerk (Onstwedde)](https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Onstwedde)): foto's van alle kanten, waaronder RCE-opnamen.
