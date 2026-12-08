# Theater Zuidplein (Rotterdam)

Het Kunstenpand aan Gooilandsingel 95 is ontworpen door De Zwarte Hond en officieel geopend in september 2020. De theaterzalen, horeca, foyer en de vestiging van Bibliotheek Rotterdam delen het pand. Het naastgelegen Zwemcentrum Rotterdam heeft een afzonderlijk BAG-pand en blijft een zelfstandig kaartgebouw. [Theater Zuidplein](https://www.theaterzuidplein.nl/bereikbaarheid-l2gp), [bouwgeschiedenis](https://www.theaterzuidplein.nl/geschiedenis-hkwz), [De Zwarte Hond](https://dezwartehond.nl/projecten/theater-zuidplein-2/)

## Plaatsing en maatvoering

- RD-oorsprong `[93075, 433630]`. De lokale x-as volgt de korte gevelrichting, 21,60° met de klok mee ten opzichte van RD-oost. Het landmark vervangt pand `0599100100018465` (BAG-bouwjaar 2021). De gegevens van Gooilandsingel 95 en Van Swietenlaan 66 verwijzen naar hetzelfde verblijfsobject. Het oorspronkelijke taaknummer voor het pand, `0599100110005801`, hoort bij het winkelcomplex aan de andere zijde van het busstation. Het zwembad ligt in pand `0599100100015411`. [Theaterpand in 3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100100018465), [adres in PDOK](https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=Gooilandsingel%2095%20Rotterdam)
- Van de modelvoet van 5072,90 m² valt 5072,43 m² samen met de BAG-omtrek van 5134,12 m². Het verschil volgt voornamelijk uit de terugliggende glaspuien aan de pleinzijde, onder de uitgekraagde bovenrand van de gevel. De vuistmaten voor de dakvlakken zijn 12,4 m NAP voor de foyer en bibliotheek, 16,7 m NAP voor de zaal en 24,9 m NAP voor de toneeltoren. Het maaiveld rond het pand is circa −0,77 m NAP. De hoogste AHN-cel ligt op 25,577 m NAP bij een dakopbouw. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [beganegrondplattegrond](https://www.locaties.nl/media/m5qh431x/plattegronden-theater-zuidplein.pdf#page=1)
- Het model geeft de aluminium sluiergevel weer met het terugliggende glas, de verticale ribben en een naar buiten oplopende bovenzijde. De welving, ribben, ramen, laadpoorten en dakinstallaties zijn gedimensioneerd uit architectbeelden en luchtfoto. De mazen van de sluier, individuele zonnecellen en fijne bewegwijzering zijn vereenvoudigd of weggelaten voor deze schaal. [Gevelbouwer](https://www.metadecor.nl/projecten/theater-zuidplein-kunstenpand-hart-van-zuid-rotterdam/), [architectbeelden](https://dezwartehond.nl/projecten/theater-zuidplein-2/)

## Controle

Vier aanzichten van het model zijn vergeleken met de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. Aan de noordoostkant staan de gesloten toneeltoren, lage achterbouw en dakinstallaties. Aan de zuidoostkant zijn de verticale metselwerkaccenten en het omgezette gevelscherm zichtbaar. Aan de zuidwestkant leest de terugliggende glazen gevel met steunribben langs het Annie M.G. Schmidtplein. Het noordwestelijke aanzicht toont de ritmiek van de zijgevel, de terugliggende achterbouw en de zonnepaneelvelden. De PDOK-reconstructie bevat de nieuwbouw en bereikt 25,82 m boven haar eigen grondvlak.

Het binaire STL-bestand op schaal 1:1000 meet 64,74 × 87,44 × 27,12 mm langs de lokale assen, inclusief een ingegraven voet van 0,90 mm. De 3244 driehoeken vormen één gesloten volume. Elke rand hoort bij twee vlakken. Het bestand heeft geen exact collineaire driehoeken of vlakken buiten de steunlimiet van 45°.

[Controlekaart](http://localhost:3000/kaart/51.88775/4.48769/200/1x1/0)

Opnieuw genereren met `node scripts/generate-theater-zuidplein.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 120 × 120 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
