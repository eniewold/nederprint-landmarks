# Koggestraat 11 (Amsterdam)

Dit hoekhuis toont aan het Singel een smalle lijstgevel met een hoge stoep rechts en een afzonderlijke kelderingang links. De twee hoge openingen, de vensterstrook bovenin en de kroonlijst met hijsbalk volgen de [voorgevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01141/equirectangular/panorama_4000.jpg). Aan de [Koggestraat](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01143/equirectangular/panorama_4000.jpg) wijkt de gevel boven de lage schuine aanbouw terug. Beide panoramabeelden zijn van de gemeente Amsterdam, 16 juni 2025.

## Ligging en bronnen

Het model vervangt `NL.IMBAG.Pand.0363100012170999`. Het nulpunt ligt op RD (121346,85, 487826,62), met de X-as naar het oosten en de Y-as naar het noorden. Vier PDOK-meetpunten bij de ingang bepalen de grondhoogte, met 43,934 m als terugvalwaarde. De voet steekt 0,55 m in het terrein. De nok ligt circa 13,83 m boven maaiveld.

De contour en dakvlakken zijn bewerkt naar [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170999), © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De grondvorm en hoogten zijn vergeleken met de BAG, PDOK-luchtfoto en het AHN. Het hoekpunt naast Singel 29 is 6 mm naar binnen verplaatst om de gedeelde bouwmuur vrij te houden.

## Aannames en weggelaten onderdelen

De kroonlijst, hijsbalk, vensters en stoep zijn geschat aan de hand van de panoramabeelden. De fijne roeden, balustrade en het ornament boven de deur zijn op printschaal te dun. De stoep is vereenvoudigd tot twee brede treden. De achtergevel is vanaf de openbare weg niet volledig zichtbaar. De raamposities daar zijn een schatting. Gedeelde bouwmuren blijven vlak.

## Bestanden en controle

`node scripts/generate-koggestraat-11-amsterdam.mjs` maakt `koggestraat-11-amsterdam.glb`, `koggestraat-11-amsterdam.json` en `koggestraat-11-amsterdam-1-1000.stl`. De STL meet 12,1 × 23,2 × 14,4 mm. Eén gesloten volume van 778 driehoeken, genus 0 en Manifold-status `NoError`. Dezelfde generatie leverde identieke bestanden.

De vier schuine aanzichten zijn vergeleken met PDOK. De doorsneden met de modellen van Singel 27 en 29 zijn gecontroleerd. De GLB en STL bevatten geen neerwaartse overhang boven 45° buiten de voet. Bambu Studio verwerkte de STL zonder steunmateriaal bij een laaghoogte van 0,2 mm.
