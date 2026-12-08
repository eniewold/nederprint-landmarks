# Woudtse Kerk (Schipluiden)

De Woudtse Kerk staat in het kerkdorp ’t Woudt. De kerk is in gebruik bij de Protestantse Gemeente ’t Woudt – Den Hoorn en vormt samen met de ingebouwde westtoren rijksmonument 33389. De Rijksdienst dateert de toren waarschijnlijk in de eerste helft van de veertiende eeuw en het eenbeukige schip omstreeks het midden van de zestiende eeuw. Het BAG-bouwjaar is 1510. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/33389), [geschiedenis van de kerkgemeente](https://www.woudtsekerk.nl/over-ons/kerkje-van-t-woudt/)

## Plaatsing en bouwdelen

- Oorsprong RD `[79940, 445887]`, x-as 17,576° tegen de klok in vanaf RD-oost en langs het schip naar de oostgevel. Schip, ingebouwde toren en aangebouwde noordelijke nevenruimte liggen in één BAG-pand `1842100000002738`. Het dichtstbijzijnde andere actieve BAG-pand ligt op ruim 13 m van de kerk. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1842100000002738)
- De BAG-contour meet 243,13 m². Van het modelgrondvlak van 243,94 m² valt 240,98 m² samen met de BAG-contour. De dakvlakken van het schip en het lagere dak langs de noordgevel volgen de vlakmetingen. De hoofdnok ligt op 15,99 m NAP, de torenschouder op 18,43 m NAP en het representatieve maaiveld rond −0,40 m NAP. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- De hoogste AHN-cel op de spits ligt op 31,21 m NAP. De bovenzijde van de leien naaldspits is geschat op 32,00 m NAP aan de hand van de hoogste AHN-cellen en schuine gevelbeelden. De haan en het losse kruiswerk zijn weggelaten. Vensternissen, galmgaten, wijzerplaten, spitsvoet, waterslagen en de afschuiningen van steunberen zijn op maat geschat uit de foto’s en vereenvoudigd voor de afdruk. [Historische Vereniging Midden-Delfland](https://monumenten.middendelfland.net/monumenten/twoudtkerk.php), [moderne en historische gevelbeelden](https://commons.wikimedia.org/wiki/Category:Dorpskerk%2C_%27t_Woudt)

## Controle

Na tijdelijke 502-responsen leverde PDOK-tegel `t/7/288/464.glb` HTTP 200. Uit de ontvangen binaire tegel zijn twee meshes van hetzelfde BAG-pand gelezen. Daarmee zijn vier aanzichten van het schip, de westtoren en de lage noordelijke aanbouw naast het landmarkmodel en schuine gevelbeelden beoordeeld. De PDOK-laag laat boven de torenschouder een korte onregelmatige top zien tot ongeveer 22,44 m boven haar eigen grondvlak. De naaldspits in dit model volgt het AHN en het profiel op de gevelbeelden.

De binaire 1:1000-STL meet 19,82 × 16,62 × 33,30 mm inclusief 0,90 mm ingegraven voet. De 1596 driehoeken vormen één gesloten volume. Iedere rand hoort bij twee vlakken. Er zijn geen collineaire driehoeken en geen vlakken buiten de steunlimiet van 45°.

[Controlekaart](http://localhost:3000/kaart/51.99628/4.29425/200/1x1/0)

Opnieuw genereren met `node scripts/generate-woudtse-kerk-schipluiden.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
