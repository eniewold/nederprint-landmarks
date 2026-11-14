# Hervormde Kerk (Dodewaard)

De hervormde kerk van Hien staat aan de Waalbandijk in de buurtschap Hien. Hien hoort bij de woonplaats Dodewaard in de gemeente Neder-Betuwe. Het BAG-adres is Waalbandijk 95, Dodewaard. Sinds 2019 is de kerk in particulier bezit; de laatste dienst was op 4 november 2018 (Wikipedia).

De bakstenen toren is van rond 1400 en heeft drie geledingen. Hij brandde in 1641 af en kreeg in 1787 bij het herstel een leien spits. De toren is rijksmonument 12931. Het middeleeuwse schip en koor zijn in 1842 afgebroken. Op de oude fundamenten kwam een neogotisch schip met een driezijdig gesloten koor zonder vensters. Aan de noordkant staat de consistoriekamer. In de BAG is het geheel één pand. Het bouwjaar 1700 in de BAG is een vervangende waarde.

## Bestanden

- `hervormde-kerk-dodewaard.glb`: één node `building:kerk`, meters, Y omhoog.
- `hervormde-kerk-dodewaard.json`: catalogusitem.
- `hervormde-kerk-dodewaard-1-1000.stl` en `hervormde-kerk-dodewaard-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 174269,89, 435547,73, op de as van het schip, op het maaiveld op NAP +9,5. Volgens het AHN ligt het maaiveld rond de kerk op NAP +9,3 tot 9,8, aan de dijkkant bij de toren iets hoger. De catalogus heeft twaalf `groundSamplePoints` op 0,7 tot 1,0 m buiten de gevels en `groundOffsetMetres` -0,3. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de nok, van de toren naar het koor (oost): 9,66 graden in RD. Dat is de richting van de BAG-gevels (9,66 tot 9,67 graden), en de nok in de 3D BAG loopt daarmee evenwijdig. +Y wijst naar het noorden.

## Onderdelen

- **Schip**:
  - 18,7 bij 9,3 m (BAG), met een zadeldak met helling 0,87 (41 graden; 3D BAG 0,87 aan beide kanten).
  - De nok ligt op de as op NAP +19,85 (AHN 19,4 tot 19,8; 3D BAG 19,87), de goten op +15,8.
  - Een gootlijst kraagt onder 50 graden 0,25 m uit; het dak loopt erover door.
  - Vier traveeën met een spitsboogvenster aan beide kanten, als nis van 0,35 m.
  - Steunberen van 0,9 m met een schuine kap tussen de traveeën, en aan de zuidkant een steunbeer vlak voor het koor.
- **Koor**:
  - 0,65 m smaller dan het schip aan beide kanten, onder dezelfde dakvlakken, zodat de goot op NAP +16,37 ligt (3D BAG 16,28).
  - Driezijdige sluiting met schilden in dezelfde helling (3D BAG 0,85 tot 0,89).
  - Diagonale steunberen op de vier hoeken van de sluiting.
  - Een venster in het rechte deel aan beide kanten; de sluiting zelf heeft geen vensters.
- **Consistoriekamer**: plat blok op NAP +12,1 (3D BAG 12,03 tot 12,14) tegen de noordkant van schip en koor, op de BAG-contour.
- **Toren**:
  - 6,9 bij 6,52 m (BAG).
  - Drie geledingen, elk 0,12 m ingesprongen: tot NAP +16,7, +23,8 en +27,3.
  - Onderste geleding: in de westgevel de deur en een spitsboogvenster.
  - Middelste geleding: drie hoge spitsboognissen per zijde.
  - Klokkenverdieping: vier spitsboognissen per zijde; de middelste twee zijn galmgaten.
  - Een kraag van 0,25 m met daarop een vierzijdige voet tot NAP +29,6 en een achtkante naald met apothema 1,75 m tot NAP +37,4 (AHN-top 37,1 op een raster van 0,5 m).
  - Op elk recht vlak van de naald, vlak boven de voet, een wijzerplaat van 1,4 m.

## Vervangen panden

- `1740100000014903`: toren, kerk en consistoriekamer.

De buurpanden liggen meer dan 12 m van de kerk. Het is een woonhuis met schuur ten noordwesten (`1740100000015621`, `1740100000015622`) en een klein pand uit 2026 (`1740103000008244`). Ze raken het model niet.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de geledingen van de toren. Deze komen uit een zijfoto van verre (RCE 20112585), geschaald op de goot van de toren in het AHN.
- de voet van de spits en de breedte van de naald: uit de foto vanuit het westen en het AHN-profiel rond het hart.
- de vensters, nissen, galmgaten, wijzerplaten en steunberen: positie en maat van de foto's vanuit het westen en het zuidoosten.
- de noordgevel: hier zijn geen foto's van gevonden. De vensters en steunberen zijn van de zuidkant gespiegeld, boven het dak van de consistoriekamer. De consistoriekamer zelf is zonder openingen gemodelleerd.

**Weggelaten:**

- het kruis met windhaan op de spits, de lijsten tussen de geledingen, de spleet in de middelste geleding en het maaswerk: dunner dan 0,9 m of minder dan 0,3 m reliëf.
- de hekpijlers en lage muren van het kerkhof bij de toren: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (4 naar 3 gebouwen).
- De voet van de kerk ligt mediaan 0,46 m onder het PDOK-maaiveld (min 0,32, max 0,63).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Hervormde_kerk_(Hien)>
- Wikidata: <https://www.wikidata.org/wiki/Q17347306>
- Rijksmonumentenregister (toren): <https://monumentenregister.cultureelerfgoed.nl/monumenten/12931>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Hien>
- RCE-foto's: <https://commons.wikimedia.org/wiki/File:Overzicht_op_het_westen_-_Hien_-_20112585_-_RCE.jpg> en <https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel_-_Hien_-_20112588_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/297908813>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000014903>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
