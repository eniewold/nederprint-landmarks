# Beth Knesset Jitzchak (Nijmegen)

De synagoge aan de Nonnenstraat 19-21 in de Nijmeegse Benedenstad is in 1756 ingewijd en is een rijksmonument (31157). Het is een bakstenen zaal op een rechthoekige plattegrond met een dubbel schilddak, een witte kroonlijst, hoge rondboogvensters en een classicistische ingangspartij met pilasters en een hoofdgestel. Links staat het schooltje uit 1872 (Pieter van der Kemp) in quasi-oosterse trant, met een geschulpte topgevel en twee paren rondboogvensters, en daartussen een smal tussenlid met deur 19. Het gebouw is in de oorlog zwaar beschadigd, in de jaren zeventig hersteld en sinds 2000 weer in gebruik als synagoge.

## Bestanden

- `beth-knesset-jitzchak-nijmegen.glb`: één node `building:synagoge`, meters, Y omhoog.
- `beth-knesset-jitzchak-nijmegen.json`: catalogusitem.
- `beth-knesset-jitzchak-nijmegen-1-1000.stl` en `beth-knesset-jitzchak-nijmegen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 187814, 429045, in de westhelft van de synagoge. Model-z 0 is NAP +18,80, de hoogte van de Nonnenstraat voor de gevels (AHN 18,8 tot 19,1). De X-as loopt langs de straat naar het oost-noordoosten, op 18 graden in RD: zo lopen de BAG-zijden van de synagoge (17,5 tot 18,2 graden) en de nokken in de 3D BAG. De straatgevel kijkt naar -Y.

Het terrein daalt achter en naast het gebouw: de binnenplaats achter ligt volgens het AHN op NAP +16,6, en de Nonnenplaats aan de westkant zakt van +18,4 naar +15,3. Het PDOK-terrein is gladder en ligt langs de achtergevel op circa +14,5. De voet loopt daarom vlak door tot NAP +13,8 (model-z -5,0). De negen `groundSamplePoints` liggen alleen in de straat, 0,7 m voor de gevels van school, tussenlid en synagoge. Punten achter of naast het gebouw zouden het model 2 tot 4 m laten zakken. `groundOffsetMetres` is -0,3.

## Onderdelen

- **Synagoge**: 14,8 bij 10,3 m (BAG), met een dubbel schilddak. Dat zijn twee evenwijdige schilddaken langs de straat met een kilgoot ertussen. De dakvlakken komen uit de 3D BAG (LoD2.2): hellingen 1,52 tot 1,66, nokken op NAP +31,28 (AHN 30,9 tot 31,2), de kilgoot op +28,46 en de schilden aan beide kopse kanten met helling 1,58.
- **Kroonlijst**: rondom op de goot (NAP +26,0), 0,35 m uitkragend met een onderkant van 45 graden.
- **Ingangspartij**: twee pilasters van 0,7 m die 0,3 m uitsteken, en een hoofdgestel van 3,9 m breed tot NAP +23,7 met een onderkant van 45 graden. De deur met bovenlicht en het halfronde venster boven het hoofdgestel zijn nissen.
- **Vensters van de synagoge**: allemaal als nissen van 0,35 m met een spitse top van 50 graden.
  - Straatgevel: drie hoge rondboogvensters van 2,2 m.
  - Oostgevel: twee vensters.
  - Achtergevel: drie hoge vensters, een klein rondboogvenster boven een rechthoekig venster en vier kelderramen.
- **Tussenlid**: plat dak op NAP +22,97 (3D BAG). De straatgevel heeft een segmentboog tot circa NAP +23,6 en deur 19 met rond bovenlicht als nis.
- **Schooltje**: in een eigen stelsel langs de straatgevel, die 2,6 graden afwijkt van de synagoge.
  - Zadeldak met de nok haaks op de straat op NAP +27,6 (AHN 27,4 tot 27,6) en hellingen 1,06. Achter is het afgewolfd met dezelfde helling. De westgevel aan de Nonnenplaats loopt 12 graden scheef (BAG).
  - Topgevel: zeven lobben van 1,2 m met halfronde toppen, 0,9 m boven het dakvlak; de middelste staat op NAP +28,5 (AHN 28,3). De hoeklobben staan op de hoekpilasters.
  - Twee paren rondboogvensters en het klaverbladvenster in de top, als nissen.
  - In de onderbouw aan de Nonnenplaats een blinde rondboogdeur en een kelderraam.
  - Schoorsteen op het westelijke dakvlak tot NAP +28,2.
  - Lage aanbouw achter de westhoek met plat dak op NAP +21,7 (3D BAG, AHN).

## Vervangen panden

- `0268100000045637`: synagoge.
- `0268100000045529`: schooltje en tussenlid (bouwjaar in de BAG ook 1756, adres Nonnenstraat 21).

Het naaste buurpand in het westen (`0268100000005625`) staat 1 tot 2 m van de westgevel, en het pand in het oosten (`0268100000006099`) 3,3 m van de oostgevel. Hun PDOK-reconstructie raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De posities en maten van de deuren, vensters, pilasters en het hoofdgestel komen van foto's, geschaald op de BAG-gevelbreedtes.
  - De vensters in de oost- en achtergevel komen van één RCE-foto vanuit het noordoosten.
  - De onderbouw aan de Nonnenplaats komt van één RCE-foto vanuit het westen.
- De lobben van de topgevel zijn vereenvoudigd tot halfronde toppen op verticale stukken, zodat ze zonder steun printen; in werkelijkheid hebben ze een golvend profiel met een stenen rand. De hoogte van de toplob komt van de foto's (het AHN ziet 28,3).
- De positie en hoogte van de schoorsteen komen van de foto's, met een kleine piek in het AHN.
- De segmentboog op het tussenlid.

**Weggelaten:**

- de grijze hoefijzerbogen rond de schoolvensters, de plint en de vensterbanken: minder dan 0,3 m reliëf.
- de dakramen in het oostvlak van het schooldak: liggen in het dakvlak.
- de keermuur en het terras achter de synagoge: dat is terrein en geen deel van het gebouw.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: beide PDOK-panden verdwijnen (71 naar 69 gebouwen).
- Het PDOK-maaiveld ligt tussen 0,7 m boven model-z 0 (in de straat) en ruim 4 m eronder (bij de binnenplaats); mediaan 1,0 m eronder. De voet staat overal onder het PDOK-terrein.

## Bronnen

- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/31157>
- Wikipedia: <https://nl.wikipedia.org/wiki/Synagoge_(Nijmegen)>
- Foto's: <https://commons.wikimedia.org/wiki/Category:Synagogue,_Nijmegen>, onder meer RCE 20167777, 20167790, 20167791 en 20167792 en de straatfoto's uit 2019
- OpenStreetMap: <https://www.openstreetmap.org/way/280744316>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000045637> en <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000045529>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
