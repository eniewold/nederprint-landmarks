# Onze-Lieve-Vrouw-Hemelvaartkerk · Hoogerheide

De neogotische kerk aan Raadhuisstraat 134 gaat terug op het ontwerp van J.J. van Langelaar uit 1882. Jacobus van Gils gaf de kerk in 1910 haar huidige vorm. Ze werd in 1912 ingewijd en de toren is in 1998 gerestaureerd. Het model omvat BAG-pand `0873100000428155`, inclusief de tegen de kerk aangebouwde volumes. De naastgelegen pastorie en het vrijstaande Heilig Hartbeeld staan buiten dit model.

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 80948 / 382077 |
| Oriëntatie | Lokale +X wijst naar de hoofdtoren, 7,90° met de klok mee vanaf RD-oost |
| Buitenwerks | Circa 59 × 29 m |
| Maaiveld rond de kerk | Geldige AHN-grondmonsters circa 21,01–21,34 m NAP |
| Referentievlak en terrein-offset | 21,15 m NAP en −0,18 m terrein-offset |
| Hoofdnok en dwarsnok | Circa 39,7 m NAP |
| Zeven dwarskappen aan weerszijden | Nokken circa 33,2 m NAP |
| Spitsvoet | Circa 49,8 m NAP, onderste spitscellen tot 62,8 m NAP |
| Geschatte top hoofdtoren | 57,20 m boven referentievlak |

BAG en 3DBAG LoD2.2 geven contour en dakvlakken. Het AHN-DSM op 0,5 m bevestigt de hoofdnok, dwarsnok, zijbeukkappen met hun puntgevels, gemetselde schacht en contour van de lage aanbouwen. Het profiel van de hoofdspits boven de gemeten voet is aangevuld uit de verhoudingen tussen de spitsbreedte en -lengte op de RCE-foto en de opname uit 2023. De drie wijzerplaten zijn in reliëf opgenomen, met de westzijde aan de Woensdrechtse kant zonder wijzerplaat. De hoogte van de wijzerplaten, circa 26 m boven straatniveau, is ook bekend uit de verslaggeving over de terugplaatsing in 2019.

Geschat uit foto's zijn de fijne spits en bekroning, de hoogste meters van de dakruiter, de hoekpinakels, het portaal, klok- en vensterreliëf, galmgaten en een deel van de steunberen. De galmgaten zijn als blinde nissen uitgevoerd. De windhaan, open details, maaswerk en decoratieve baksteenbanden zijn vereenvoudigd of weggelaten. De westelijke aanbouwen zijn gecontroleerd aan de hand van de actuele PDOK-luchtfoto.

## Genereren en controleren

```sh
node scripts/generate-onze-lieve-vrouw-hemelvaartkerk-hoogerheide.mjs
```

De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de hoge naaldspits met drie wijzerplaten, de reeks zijbeukgevels en aansluiting tussen het dwarsschip en de westelijke aanbouwen. [Controlekaart](http://localhost:3000/kaart/51.42295/4.32250/200/1x1/0)

## Bronnen

- BAG-contour en dakvlakken. [3DBAG 0873100000428155](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000428155)
- Hoogtes en actuele dakdetails. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Bouwhistorie, inwijding en wijzerplaten. [Gemeente Woensdrecht](https://www.woensdrecht.nl/rk-kerk-onze-lieve-vrouw-hemelvaartkerk-hoogerheide), [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-o-l-v-hemelvaartkerk-in-hoogerheide), [ZuidWest Update](https://www.zuidwestupdate.nl/nieuws/Kerk-in-Hoogerheide-krijgt-zijn-uurwerken-weer-terug/)
- Referentiefoto's. [RCE-foto 20346790 en opname uit 2023](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-Hemelvaartkerk_(Hoogerheide))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.42295/4.32250/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3536 driehoeken zonder steungroepen. Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, RCE en actuele schuine foto's.
