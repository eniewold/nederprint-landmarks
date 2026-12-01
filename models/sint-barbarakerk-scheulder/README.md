# Sint-Barbarakerk (Scheulder)

De mergelstenen kerk aan de Scheulderdorpsstraat ontstond in 1850. De firma Lemmens uit Beek bouwde haar op grond van het echtpaar Ploumen-Jacobs. In 1903–1904 werden de vier geledingen van de toren en het zangersoksaal toegevoegd. Uit die fase stammen vermoedelijk ook de spitsboogvensters van het schip. Het kerkgebouw is rijksmonument 18232. [A.G. Schulte, bouwgeschiedenis en opmetingstekening](https://www.dbnl.org/tekst/schu211marg01_01/schu211marg01_01_0010.php) · [Gemeentelijke kerkenvisie 2025, p. 13](https://www.eijsden-margraten.nl/bestanden/docs/bestuur%20en%20organisatie/Raad/RIB%20-%202025/20250701%20A19a%2020250625%20College%20van%20B%20en%20W%20-%20Bijlage%201%20RIB%20Kerkenvisie.pdf#page=13)

## Plaats en maatvoering

Het RD-anker ligt op X 187021 en Y 315619. De lokale X-as volgt de hoofdnok van de noordnoordoostelijke toreningang naar het zuidzuidwestelijke koor, onder −108,53° ten opzichte van RD-oost. De grondslag van 235,24 m² omvat de hoofdtoren, polygonale traptoren, het eenbeukige schip, de halfronde apsis en de sacristie met uitbreiding. De hoofdnok ligt rond NAP +169,85 m en de goot rond NAP +165,9 m. Het model vervangt pand `NL.IMBAG.Pand.0936100000002243`. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000002243) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Model

Het hoofdvolume volgt de gemeten dakvlakken. Het schip heeft drie traveeën, gevolgd door de rechte koortravee met aan weerszijden een venster. De halfronde apsis is blind. De toren heeft een bordestrap, overhoekse steunberen en per gevel twee galmnissen. De polygonale traptoren staat tegen de oostwand. Achter de apsis ligt de sacristie met een jongere uitbreiding aan de oostkant. [Opmetingstekening door A. Warffemius, 1987, afb. 177](https://www.dbnl.org/tekst/schu211marg01_01/schu211marg01_01_0010.php) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/scheulder/barbara)

De verankering gebruikt het lage straatpeil van NAP +157,12 m. Het bordes ligt rond NAP +158,53 m, het terrein rond het koor rond NAP +159,5 m. De twee zijtrappen zijn als vier brede treden per zijde uitgevoerd. De zijtrappen liggen gedeeltelijk buiten de BAG-contour. De omliggende panden staan vrij. Het uiteinde van de ingesnoerde spits is op NAP +187,6 m geschat uit de gemeten dakhelling en de beelden. AHN meet tot NAP +187,01 m. Voor de print versmalt de naald tot een eindvlak van 0,90 m tussen de vlakke zijden. [Film van de parochie, buitenbeelden](https://www.youtube.com/watch?v=afA18cv_FUs)

De profielen van de cordonlijsten, galmnissen, spitsboogvensters, steunberen, het tentdak van de traptoren en de schoorsteentop zijn uit foto's en de opmeting geschat. Het halfronde bovenlicht van de sacristie is als nis gemaakt. Het hekwerk, de metalen bekroning en de fijne raamtracering zijn op 1:1000 weggelaten.

## Controle

Vier renders van het model zijn vanuit dezelfde standpunten naast PDOK en grondfoto’s gelegd. De controlekaart toont de kerk met de landmarkoptie aan en uit. De projectie dekt 99,78% van de BAG-contour. In de vergelijking met AHN valt 86,03% van de 938 gezamenlijke cellen binnen 1 m en 90,83% binnen 2 m. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187020.86/315619.28/1:380/1x1/0.36)

De proefexport op 1:1000 van 100 × 100 mm bevat de hele kerk tussen X 42,22 en 57,86 mm en Y 35,66 en 67,91 mm. De spits bereikt Z 33,81 mm inclusief terrein en kaartvoet. De 3MF bevat geen steunonderdeel voor de kerk. Het losse STL-bestand vormt één gesloten volume van 30,60 × 12,87 × 30,98 mm met 4.442 driehoeken. Bambu Studio maakte 155 lagen met een P1S PLA-profiel, een mondstuk van 0,4 mm en laaghoogte van 0,2 mm. De slicer gaf geen waarschuwingen en gebruikte geen steun.

```sh
node scripts/generate-sint-barbarakerk-scheulder.mjs
```
