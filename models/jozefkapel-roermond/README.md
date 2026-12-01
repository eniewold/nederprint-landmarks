# Sint-Jozefkapel in De Weerd (Roermond)

De bakstenen kapel aan De Weerd 4 staat op de voormalige grens tussen Horn en Roermond. De voorganger is rond 1810 gedocumenteerd. De vergrote kapel dateert uit 1860–1861. Tekeningen in het gemeentearchief tonen de herbouw in 1911 naar ontwerp van architect Du Pont. Roermond wees de kapel op 19 maart 1996 aan als gemeentelijk monument. Stichting Rura restaureerde haar in 1999 na aardbevings- en overstromingsschade. [Stichting Rura, geschiedenis van de kapel](https://www.rura.nl/wp-content/uploads/2023/11/231126-St-Joseph-kapel-in-de-Weerd.pdf) · [Monumentenlijst Gemeente Roermond, p. 8](https://www.roermond.nl/file/monumentenlijst-gemeente-roermond-versie-13-april-2021#page=8)

## Ligging en maatvoering

Het model ligt op RD X 195961 en Y 357857. De lokale X-as volgt de nok van het zuidwestelijke portaal naar het noordoostelijke koor, onder +40,4° ten opzichte van RD-oost. De BAG-grondslag van 99,24 m² omvat het voorportaal, het eenbeukige schip, de driezijdige koorsluiting en de lage aanbouw achter het koor. Het model vervangt pand `NL.IMBAG.Pand.0957100000239080`. Het afzonderlijke buurpand `NL.IMBAG.Pand.0957100000239094` blijft op de kaart uit PDOK komen. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000239080) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

Het plaatselijke AHN-maaiveld ligt rond NAP +18,7 m. De goot ligt rond NAP +24,6 tot +24,8 m, de nok rond NAP +28,4 m en het lage achterdak rond NAP +21,8 m. De hoogste leien bekroning is geschat op NAP +30,72 m, boven de fijnste meting in het AHN.

## Model

De foto's tonen het gemetselde schip met drie traveeën per zijde, spitsboogvensters en getrapte steunberen. Het voorportaal heeft een piramidedak, een rond venster en een deur in elk van beide zijgevels. Het hogere oculus van de voorgevel ligt onder het klokkengeveltje. Foto's van binnen tonen drie spitsboogvensters in de koorsluiting. De buitenbeelden tonen een lage aanbouw tussen het koor en de buurwoning. [Kerkgebouwen in Limburg, gevel- en interieurfoto's](https://www.kerkgebouwen-in-limburg.nl/kerken/roermond/jozefkapel-de-weerd) · [Stichting Rura, kapel en restauratie](https://www.rura.nl/projecten/onroerende-zaken/sint-josephkapel/)

De generator snijdt de dakvlakken uit de BAG-contour. De klokkenmuur, gemetselde schoren, nissen, plint, portaal en achteraanbouw zijn afzonderlijke bouwdelen die één gesloten printvolume vormen. De schoudermaat en hoogte van de klokkenmuur, het schilddak op het voorportaal, de nissen, oculi en zijdeurprofilering, de steunbeerafdekkingen, de onderste trede en het reliëf in de koorvlakken zijn uit foto's geschat. Het woonhuis schermt de rechte noordoostkop af. Het schuine noordwestelijke koorvlak en de blinde kant van de lage aanbouw zijn zichtbaar vanaf de openbare weg. [Street View, juli 2024](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=51.20874%2C5.97340&heading=156&pitch=6)

De open galmboog is aan weerszijden als blinde nis gemodelleerd om 0,91 m doorlopend metselwerk te behouden. Het dunne metalen kruis, het loodwerk van ramen en de inscripties zijn weggelaten op printschaal.

## Controle

Vier renders met dezelfde camera zijn naast PDOK en foto’s gelegd. De gemodelleerde voet dekt 99,61% van de BAG-contour en overlapt de woning niet. Op het AHN-raster ligt het model op 384 gezamenlijke cellen in 88,02% van de gevallen binnen 1 m en in 95,05% binnen 2 m. Het model voegt het piramidedak van het portaal, het getrapte profiel van de klokkenmuur en de spitsboogvensters op alle zichtbare gevels toe.

Op de 3D-kaart is de kapel met de landmarkoptie aan en uit gecontroleerd. De woning blijft in beide standen zichtbaar. De proefexport van 100 × 100 mm op 1:1000 bevat de hele kapel tussen X 42,29 en 57,74 mm en Y 43,36 en 57,33 mm. De klokkenmuur bereikt Z 15,43 mm inclusief kaartvoet en terrein. De 3MF bevat geen steunonderdeel voor de kapel. [Controlekaart](http://127.0.0.1:3000/kaart/rd/195961.10/357856.86/1:380/1x1/0.46)

Het STL-bestand op 1:1000 vormt één gesloten volume van 17,09 × 8,11 × 12,54 mm met 1.964 driehoeken. Bambu Studio maakte 63 lagen met het P1S PLA-profiel, een mondstuk van 0,4 mm en laaghoogte van 0,2 mm. De slicer gaf geen waarschuwingen en gebruikte geen steun. Het STL-bestand op 1:100 is voor een losse afdruk.

```sh
node scripts/generate-jozefkapel-roermond.mjs
```
