# Hervormde Kerk (Elspeet)

Hervormde Kerk of Dorpskerk aan de Nunspeterweg in Elspeet (rijksmonument 30847): een laatgotische eenbeukige dorpskerk met een 15e-eeuws, driezijdig gesloten en gepleisterd koor, een sobere bakstenen westtoren met spaarvelden van omstreeks 1800, en een schip dat in de 19e en 20e eeuw (1920, 1991) in quasi-gotische stijl is verbouwd en uitgebreid tot een brede dwarskerk met lage aanbouwen. Maaiveld circa NAP +30,8 m, nok van de dwarskerk NAP +44,35 m, kroonlijst van de toren NAP +50,5 m en spits NAP +62,5 m.

- `hervormde-kerk-elspeet.glb` en `hervormde-kerk-elspeet.json`: het landmarkmodel en het catalogusitem.
- `hervormde-kerk-elspeet-1-100.stl` en `hervormde-kerk-elspeet-1-1000.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

Het model is gebouwd in een eigen stelsel langs de nok van schip en koor, 1,5 graden onder oost in RD (nokken in de 3D BAG -1,2 graden, nok en gevels van de dwarskerk 1,6 graden). De oorsprong ligt op de kruising van de nokken op het maaiveld (RD 182293,60 / 478336,95), X wijst naar het koor (oost) en Y naar het noorden. De onderkant ligt 1,0 m onder het maaiveld; `groundOffsetMetres` is -0,4 en twaalf `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels rondom.

## Onderdelen

Eén gesloten solid (`building:kerk`, genus 0):

- Westtoren van twee geledingen met een versnijding van 45 graden, een kroonlijst en een achtkante leien spits met een licht uitlopende voet.
- Kort schip onder een zadeldak van 56 graden tussen de toren en de dwarskerk.
- Brede dwarskerk onder een zadeldak van 52 graden met topgevels met opstaande rand en een pinakel, en twee dakkapellen op elk dakvlak.
- Koor: het bakstenen deel tegen de dwarskerk met doorlopend dakvlak aan de zuidkant en een lessenaarsdak aan de noordkant, het witte koor met driezijdige sluiting, schilden door het nokeinde en steunberen op de hoeken.
- Lage aanbouwen met schilddaken ten zuidwesten en noordwesten van het schip, vleugels met schilddaken aan de zuid- en noordkant van de dwarskerk, twee platte entreegebouwen met een afgeschuinde hoek.
- Lisenen langs de oostgevel van de dwarskerk.
- Vensters, deuren, galmgaten en spaarvelden als blinde nissen van 0,3 tot 0,4 m diep.

## Geschat en weggelaten

Plattegrond uit de BAG, hoogtes en dakhellingen uit het AHN en de 3D BAG. De hoogte van de versnijding van de toren (NAP +44,2), de vorm van de spitsvoet en de top van de spits (AHN 61,9 naast de as, aangenomen 62,5), de maten van dakkapellen en pinakels, en de plaats en grootte van vensters en deuren zijn geschat uit foto's. Het hekwerk van de omgang, bol, kruis en haan, de wijzerplaten en het smeedijzeren kruis op het koor zijn kleiner dan 0,9 m of leuningen en weggelaten.

## Controle

De generator meldt één component met genus 0. Een 1:1000-export met overhangsteun van 45 graden vult 0,1 mm³ op; in de export staat de voet gemiddeld 0,55 m in het PDOK-maaiveld (minimaal 0,46 m) en is het PDOK-pand vervangen.

## Bronnen

- [Rijksmonumentenregister 30847](https://monumentenregister.cultureelerfgoed.nl/monumenten/30847), [Reliwiki](https://www.reliwiki.nl/index.php/Elspeet,_Nunspeterweg_5_-_Dorpskerk), [Wikidata](https://www.wikidata.org/wiki/Q17437794) en foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Elspeet)).
- BAG-pand 0302100000114630, PDOK 3D BAG, AHN (dsm_05m en dtm_05m) en PDOK-luchtfoto.
- [Controle op de kaart](http://localhost:3000/kaart/52.29234/5.78727/200/1x1/0).
