# Kandelaarkerk (Schildwolde)

Gereformeerde kerk aan de Hoofdweg 32 uit 1911, ontworpen door S. Blokzijl uit Ten Boer; sinds 1945 vrijgemaakt, nu NGK, gemeentelijk monument. De kerk heeft een T-vormige plattegrond: een schip met de ingangsgevel naar de Hoofdweg en een breder dwarsschip aan de achterkant, beide met zadeldaken en dezelfde nok. Midden in de ingangsgevel staat de geveltoren met een open klokkenverdieping en een ingesnoerde, achtkante naaldspits op een vierkante voet. Tegen de zuidflank ligt een lage aanbouw met plat dak. Achter het dwarsschip liggen verenigingsgebouw De Kandelaar (plat dak), een zaal met flauw zadeldak en een lage vleugel met lessenaarsdak; die horen bij hetzelfde BAG-pand en staan daarom in het model.

Alle dakvlakken zijn planvergelijkingen, gefit op de 3D BAG (LoD2.2) en gecontroleerd tegen het AHN4-DSM (0,5 m). Ze zijn gebouwd in een stelsel langs het schip en samengevoegd tot één gesloten solid (genus 0), steunvrij printbaar op 1:1000. Vensters en deuren zijn blinde nissen van 0,35 m (in de klokkenverdieping 0,6 m) met een spitse bovenkant van 45 graden; in het echt zijn het rondbogen.

- Oorsprong: op de as van het schip, 8 m oostelijk van de as van het dwarsschip, RD 249795,95 / 582719,51. +X wijst naar de ingangsgevel (124 graden vanaf noord, OZO, uit de BAG-contour), +Y naar links (NNO). Modelhoogte 0 is NAP 0, het maaiveld rond de kerk.
- De BAG-contour ligt 0,4 m naar het ZZW naast de nok en de gevels in het AHN; het model volgt het AHN.
- BAG-pand: 0040100000016725 (kerk, aanbouw, verenigingsgebouw, zaal en lage vleugel samen).
- Printbestanden: `kandelaarkerk-schildwolde-1-1000.stl` en `kandelaarkerk-schildwolde-1-100.stl`.
- [Controle op de kaart](http://localhost:3000/kaart/53.22284/6.80626/200/1x1/0).

Onderdelen:

- Schip, 11,44 m breed, 17,5 m van het dwarsschip tot de ingangsgevel: nok NAP +11,6, dakvlakken 45 graden, goten NAP +5,9. Per travee aan beide langsgevels twee rondboogvensters, met lisenen tussen de travees.
- Dwarsschip, 8,9 x 17,0 m: nok NAP +11,6, dakvlakken 52 graden, goten NAP +6,0. Op beide dwarsgevels onder twee paren vensters, in de gevelspits een hoog middenvenster met twee lagere ernaast, knielers op de goothoeken en een post op de top. Op het westelijke dakvlak een plat afgedekte uitbouw tot NAP +9,2.
- Ingangsgevel: hoekposten tot NAP +8,4 op beide schouders en een paar rondboogvensters aan weerszijden van de toren.
- Geveltoren, 3,5 x 3,5 m, springt 1,1 m voor de gevel uit: hoofdingang, groot rondboogvenster en twee kleine vensters in de schacht, waterlijst op NAP +11,0, klokkenverdieping met twee rondboogopeningen per zijde tot NAP +13,9, kroonlijst als kraag van 45 graden tot NAP +14,2. Daarop een vierkante, ingesnoerde voet tot NAP +15,3 en een achtkante naald tot NAP +21,3.
- Lage aanbouw tegen de zuidflank: plat dak op NAP +3,05, twee vensters en een deur.
- Verenigingsgebouw De Kandelaar: plat dak op NAP +3,75.
- Zaal: zadeldak van 19 graden met nok NAP +6,95; het zuidvlak loopt door over een lage strook tot NAP +2,65.
- Lage vleugel aan de westkant: lessenaarsdak van NAP +1,95 tot 3,65 en een platte strook op NAP +1,95.

Geschat: de hoogtes van de klokkenverdieping en de spits komen uit de verhoudingen op foto's (de spits is te dun voor het AHN, dat naast de top 20,7 meet), net als de hoekposten en de plaats en maat van de vensters. De noordflank van het schip is gelijk aan de zuidflank aangenomen. Het aantal vlakken van de naald (acht) is van foto's afgeleid.

Weggelaten: de witte balustrades in de klokkenverdieping en op de geveltoppen, het kruis op de spits, de getande gevelafdekkingen, de trappen voor de ingang, de lichtkoepels, de ventilatiekap en de zonnepanelen op de achterbouw, en de vensters van de achterbouw (kleiner dan 0,9 m, plat of niet gefotografeerd).

Het maaiveld ligt rond de kerk op NAP -0,1 tot +0,1, bij de zaal op -0,3 tot -0,5 en bij de lage vleugel op -0,6 tot -0,8. De maaiveldpunten liggen daarom alleen rond de kerk, de onderkant loopt tot 1,2 m onder de modelnul door en `groundOffsetMetres` is -0,5.

De exportcontrole op 1:1000 laat het PDOK-pand weg (45 tegen 46 gebouwen in de uitsnede). Het PDOK-maaiveld ligt binnen de muren van de kerk 0,39 tot 0,84 m boven de modelnul (mediaan 0,57); onder de zaal -0,22 tot 0,43 en onder de lage vleugel -0,33 tot -0,13, waar de onderkant nog minstens 0,87 m in het terrein steekt. Over het hele model: mediaan 0,36.

Bronnen: [Reliwiki](https://reliwiki.nl/index.php/Schildwolde,_Hoofdweg_32_-_Kandelaarkerk), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SchildwoldeGKVrijgemaakt.jpg), [OpenStreetMap](https://www.openstreetmap.org/way/52818277), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000016725), PDOK BAG, AHN en luchtfoto.
