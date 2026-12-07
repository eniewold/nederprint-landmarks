# Christelijke Gereformeerde Kerk (Soest)

De zaalkerk aan Julianalaan 90 in Soestdijk werd op 9 april 1924 geopend. De hoge bakstenen straatgevel heeft een rondboogportaal en een groep van vijf getrapte, verticale vensters. De lagere platte achterbouw volgt de helling naar het zuidwesten.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [148398, 465892] met de lengteas 40,56° linksom vanaf RD-oost. Het model vervangt BAG-pand `NL.IMBAG.Pand.0342100000009386`. De BAG-contour uit 3D BAG beslaat 282,47 m².
- De AHN5-meetpunten rond de hogere kerkzaal liggen rond +18,59 m NAP. Bij de achterbouw daalt het maaiveld tot circa +16,03 m NAP. De grondpunten in de JSON liggen rond de hogere kerkzaal. De doorlopende voet reikt 2,91 m onder het lokale nulpunt om de achterbouw op het lage terrein te laten aansluiten. De ingestelde grondoffset is 0 m.
- De STL meet 27,6 × 10,5 × 14,4 mm op 1:1000, inclusief de diepe voet. Genereer de bestanden opnieuw met `node scripts/generate-christelijke-gereformeerde-kerk-soest.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- De kerkzaal onder zadeldak en de achterbouw zijn afzonderlijke volumes met dakvlakken uit 3D BAG. De hoogste rasterretour in AHN5 is +29,974 m NAP. De nok van de gemodelleerde kap ligt rond +29,98 m NAP en de lichte opstand in de voorgevel reikt tot +30,07 m NAP. Het platte dak ligt rond +21,93 m NAP.
- De vorm en diepte van het rondboogportaal, de vijf vensteropeningen, de smalle gevelspleet en de zijopeningen zijn uit gevelbeelden afgeleid. De zij- en achtergevels zijn als meetbare bouwvolumes uitgewerkt aan de hand van de PDOK-luchtfoto en 3D BAG. Gevelopeningen aan die kanten, raamroeden, metselwerkdetail, gevelletters en zonnepanelen zijn weggelaten voor deze schaal.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn vergeleken. De voorgevel is naast beelden van de kerkelijke gemeente en de Soester Courant gelegd. De controle van de zij- en achtergevel steunt op de PDOK-luchtfoto en de gereconstrueerde dak- en gevelvlakken. In het vergelijkingsbeeld ligt het model op de hoogte van de hogere kerkzaal en de reconstructie op één hoogtebasis met het laagste achterterrein.

De generator gaf `NoError`, één verbonden volume, genus 0 en 274 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.18113/5.29067/200/1x1/0)

## Bronnen

- [Geschiedenis van de Christelijke Gereformeerde Kerk Soest](https://www.cgksoest.nl/gemeente/4-geschiedenis)
- [Gevelbeeld van de kerkelijke gemeente](https://www.cgksoest.nl/images/pic01.jpg) en [Soester Courant, 4 april 2012, p. 35](https://www.roberth.nl/soestercourant/20120404.pdf#page=35)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0342100000009386) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
