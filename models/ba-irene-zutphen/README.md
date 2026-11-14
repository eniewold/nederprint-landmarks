# B.A. Irene (Zutphen)

Irenekapel aan de Schoolstraat 51 in De Hoven, Zutphen: een kleine gepleisterde kerkzaal zonder toren (in gebruik genomen in 1908, architect A. Warnaar; BAG-bouwjaar 1919), sinds 1990 de kerk van de hervormd-gereformeerde gemeente, in 2017 gerenoveerd. Maaiveld NAP +7,75 m, goten NAP +13,2 m, nok NAP +16,42 m.

## Bestanden

- `ba-irene-zutphen.glb`: één node `building:kerk`, meters, Y omhoog.
- `ba-irene-zutphen.json`: catalogusitem met oorsprong, `xAxis`, `groundSamplePoints` en `replacesBuildings`.
- `ba-irene-zutphen-1-100.stl` en `ba-irene-zutphen-1-1000.stl`: om los te printen, Z omhoog, in millimeters.
- Generator: `scripts/generate-ba-irene-zutphen.mjs`.

## Oorsprong en oriëntatie

Oorsprong midden op de nok, RD 209391,09 / 461850,41. De x-as loopt langs de straatgevel (19,5 graden in RD, uit de BAG-gevels en de nok in de 3D BAG); de tuitgevel kijkt naar -x, de Schoolstraat ligt naar -y. Het model zakt 0,3 m in het maaiveld; tien maaiveldpunten liggen 0,8 m buiten de gevels.

## Onderdelen

- Kerkzaal van 14,05 × 8,35 m met zadeldak van 37,6 graden (dakvlakken als planvergelijking, maten uit 3D BAG en AHN).
- Windveren 0,3 m over beide kopgevels en een gootlijst langs beide langsgevels, met de onderkant onder 45 graden of steiler.
- Tuitgevel met twee spitsboogdeuren; drie spitsboogvensters per langsgevel; alle openingen als blinde nissen van 0,35 m.
- Lage aanbouw met plat dak (NAP +11,1 m) aan de oostkant, 1,25 m teruggezet achter de straatgevel, met een dienstingang.

## Geschat en weggelaten

- Geschat: plaats en maat van deuren en vensters van één foto van de straat- en westgevel (Reliwiki); de vensters in de noordgevel zijn gespiegeld aangenomen; de maat van gootlijst en windveren.
- Weggelaten: de kleine luifel boven de dienstingang (minder dan 0,9 m diep), de stoep en de plint. De schuurtjes ten noorden van de kerk (BAG-pand 0301100000020587, 1988, zonder verblijfsobject) horen niet bij de kerk en blijven als PDOK-reconstructie staan.

## Controle

Eén gesloten solid met genus 0; de printcheck op 1:1000 met 45 graden geeft minder dan 3 % extra volume. Een export op 1:1000 van een uitsnede rond de kerk toont het model zonder het PDOK-pand, met de voet 0,35 tot 0,60 m (mediaan 0,47) onder het PDOK-maaiveld.

## Bronnen

- [Reliwiki: Zutphen, Schoolstraat 51 - Irenekapel](https://reliwiki.nl/index.php/Zutphen,_Schoolstraat_51_-_Irenekapel)
- [OpenStreetMap way 269590179](https://www.openstreetmap.org/way/269590179)
- [3D BAG, pand 0301100000015145](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000015145) (CC BY 4.0, 3DGI / TU Delft)
- PDOK: BAG WFS, AHN WCS (dsm_05m, dtm_05m) en luchtfoto
