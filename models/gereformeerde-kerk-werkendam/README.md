# Gereformeerde Kerk (Werkendam), 1913-1945

Verdwenen kerk van de Gereformeerde Kerk van Werkendam, tussen de Hoogstraat en de Sasdijk. Ontworpen door H.J. Tiemens Jr. uit Arnhem, gebouwd in 1912 op de plek van de kerk uit 1859 en in 1913 in gebruik genomen. In de nacht van 21 op 22 april 1945 is de kerk door de Duitse bezetter opgeblazen, een kwartier voor de hervormde kerk. Na een houten noodkerk kwam op dezelfde plek in 1955-1956 de Maranathakerk (B.W. Plooij), die er nu staat.

Het gebouw bestaat niet meer en staat dus niet in de BAG, de BGT, het AHN of de luchtfoto. Plaats en plattegrond komen van het kadastrale minuutplan van 1948/49, de opstand van ansichtkaarten van voor 1945. Alle hoogtes zijn daardoor schattingen; zie [Geschat](#geschat).

- GLB/JSON: één node `building:kerk` in meters.
- STL op 1:1000: 21,8 × 25,8 × 37,5 mm.
- Genereren: `node scripts/generate-gereformeerde-kerk-werkendam.mjs`.

## Periode

`buildYear` is 1913 en `demolishedYear` 1945: het model staat alleen op de kaart en in de export als ‘Gebouwen tot een bouwjaar’ op een jaar van 1913 tot en met 1944 staat (`buildYear=1944` in de deellink). Zonder filter, en bij 1945 of later, staat het er niet.

De Maranathakerk (BAG-pand 0870100000023348, bouwjaar 1956) staat op dezelfde plek. Binnen de periode van het model valt zij al weg door haar bouwjaar; `replacesBuildings` is daarom leeg.

## Oorsprong en oriëntatie

Oorsprong RD (121021,6; 425221,8), lat/lon 51,814582 / 4,894444, in het hart van de kerkzaal op maaiveld. +X wijst naar het oosten, +Y naar het noorden (Sasdijk); `xAxis` [1; 0]. De toren met de ingang staat op de zuidwesthoek, richting -Y, aan het eind van het steegje vanaf de Hoogstraat. `groundOffsetMetres` -0,3.

De plaats is bepaald door het minuutplan (schaal 1:1000, sectie O blad 1) met een gelijkvormigheidstransformatie op de huidige BAG-panden en kadastrale percelen te leggen: schaal 0,213 m per pixel, 10 graden gedraaid. Panden van voor 1940 langs de Hoogstraat en de Sasdijk vallen dan binnen 1 tot 2 m op hun plek. Op het minuutplan staat op perceel 2111 de omtrek van de verwoeste kerk nog dun ingetekend; de westgevel van het model ligt op die lijn (RD x 121011,6), de noordgevel op de perceelsgrens met het buurperceel (RD y 425229,3). De gevels lopen binnen een graad evenwijdig aan de RD-assen. De nauwkeurigheid van de plaats is 1 tot 2 m.

## Onderdelen

- **Kerkzaal**: 20 × 15 m, goot op +9,3 m, schilddak met de nok oost-west op +16,1 m (noord- en zuidschild 42 graden, oost- en westschild 56 graden).
- **Topgevels**: zes risalieten van 4,7 m breed met een zadeldak dat in het schilddak verdwijnt (top +11,3 m) en een groot rondboogvenster als blinde nis: twee in de noordgevel, twee in de westgevel en twee in de zuidgevel.
- **Schoorsteen** tussen de twee noordelijke topgevels, 1 × 1 m, tot +15 m.
- **Consistorie** tegen de noordgevel: 8,4 × 6 m, plat dak op +4,5 m, twee vensters aan de Sasdijkzijde.
- **Traptorentje** op de noordoosthoek: 2,8 × 2,8 m, goot +7,4 m, tentdak tot +9,2 m.
- **Erker** met lessenaarsdak midden in de westgevel.
- **Dakkapelletjes**: twee driehoekige op het noordschild en twee op het zuidschild.
- **Noordgevel oostelijk van de topgevels**: een tweelichtvenster en een hoge smalle nis.
- **Toren** op de zuidwesthoek, gelijk met de westgevel: vierkante schacht van 5,0 m in drie geledingen (4,8 en 4,6 m) tot +19,5 m, vier topgevels tot +22,2 m en een ingesnoerde achtkante naaldspits tot +37,5 m. Per zijde twee galmgaten en twee vensters als nissen, de ingang met bovenlicht in de zuidzijde.

## Geschat

- **Alle maten boven het maaiveld** komen van foto's. De schaal is geijkt op de toren (schacht 5 m breed, uit de deur en een voorbijganger op de ansichtkaart vanaf de Hoogstraat) en op het consistorie (4,5 m hoog). Daaruit volgen een noordgevel van circa 20 m, topgevels van 4,7 m en een goot op 9,3 m. Reken op een onzekerheid van 10 tot 15 %.
- **Breedte van de zaal**: het perceel is 24,7 m breed, de foto geeft 18 tot 22 m. Het model houdt 20 m aan, met de westgevel op de dunne lijn van het minuutplan; aan de oostkant blijft dan een strook van 5 m over.
- **Diepte van de zaal** (15 m): uit de twee topgevels en de erker van de westgevel, die op de foto sterk verkort te zien zijn. De RAF-luchtfoto van 3 februari 1945 toont het dak, maar is te onscherp voor een maat.
- **Torenhoogte**: schacht 19,5 m en spits tot 37,5 m, uit de verhouding van spits tot schachtbreedte op de foto vanaf de Sasdijk en van schacht tot schachtbreedte op de foto's vanaf de Hoogstraat. De twee foto's geven voor de schacht 18,5 tot 24 m.
- **Zuidgevel en oostgevel** staan op geen enkele foto. De twee topgevels in de zuidgevel zijn aangenomen naar de noordgevel (de luchtfoto toont aan die kant lichte en donkere driehoeken in het dak), verschoven naar het oosten omdat de toren op de zuidwesthoek staat. De oostgevel is vlak gelaten; de dakkapelletjes op het zuidschild zijn gespiegeld van het noordschild.
- **Plaats van de toren**: aan het eind van het steegje vanaf de Hoogstraat en op de foto vanaf de Sasdijk achter de zuidelijke topgevel van de westgevel. Of hij voor de zuidgevel uitsteekt (zoals in het model) of in de hoek van de zaal stond, is uit de bronnen niet op te maken.

## Weggelaten of vereenvoudigd

- Vensters, galmgaten en de torendeur zijn blinde nissen van 0,35 tot 0,4 m; traceringen, glas-in-lood en de wijzerplaten in de torengevels zijn weggelaten.
- De erker van de westgevel hangt op de foto op de verdieping; in het model staat hij op het maaiveld, zodat hij zonder steun printbaar is.
- Het dakoverstek met de windveren van de topgevels, de goten, de pironnen op de nok, de haan op de spits en de regenpijpen (kleiner dan 0,9 m of een vrije overhang).
- De lage aanbouw met plat dak die op de foto links van het consistorie voor de noordgevel te zien is: op het minuutplan ligt die grond bij het buurperceel, en de foto laat niet zien of het bij de kerk hoorde.
- Het hek, de tuinmuur en de beplanting van het voorterrein.

## Controle

De generator meldt één gesloten component met genus 0. De test in `tests/landmark-models.test.ts` (webshop) controleert de catalogusvelden, de plaatsing op een uitsnede rond de locatie en de 45-gradensteuncontrole op het hele model: de steun voegt 2,5 % volume toe (grens 3 %), in geen enkele doorsnede meer dan 3 % oppervlak. De GLB is in three.js van vier kanten bekeken. Op de kaart stond het model bij de controle met een bouwjaarfilter op het maaiveld, met de toren op de zuidwesthoek; een printpreview van een uitsnede van 108 × 108 m (1:540) bevat de hele kerk. Renders vanuit de standpunten van de ansichtkaarten zijn naast de kaarten gelegd.

## Bronnen

- [Reliwiki: Werkendam, Hoogstraat - Gereformeerde Kerk (1912 - 1945)](https://www.reliwiki.nl/index.php/Werkendam,_Hoogstraat_-_Gereformeerde_Kerk_(1912_-_1945)): bouwjaar, architect en ansichtkaarten vanaf de Sasdijk en de Hoogstraat
- [gereformeerdekerken.info: De Gereformeerde Kerk te Werkendam (2)](https://gereformeerdekerken.info/2020/11/12/de-gereformeerde-kerk-te-werkendam-2/)
- [Kerkenpaspoort Altena](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf): geschiedenis van kerk en Maranathakerk
- [verdwenengebouwen.nl 5105](http://verdwenengebouwen.nl/gebouw/5105): datum van de verwoesting
- Kadastraal minuutplan Werkendam sectie O blad 1, dienstjaar 1949 (opgemaakt maart 1948)
- RAF-luchtfoto 4/1698 nr. 3080 van 3 februari 1945, schaal 1:7600
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [Kadastrale Kaart](https://service.pdok.nl/kadaster/kadastralekaart/wfs/v5_0) voor het inpassen van het minuutplan
