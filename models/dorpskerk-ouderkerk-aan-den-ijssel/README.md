# Dorpskerk (Ouderkerk aan den IJssel)

Laatgotische kruiskerk aan de Kalverstraat 1 met een vijfzijdig gesloten koor, een middeleeuwse westtoren en een steile achtzijdige naaldspits. Het koor dateert van circa 1430. Het houten westportaal met fronton dateert uit 1795. Kerk en westtoren vallen onder rijksmonument 31987.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 103255, 438845 m. De lokale x-as maakt een hoek van 8,62° met RD-oost en loopt van de westtoren naar het koor.
- Het model vervangt uitsluitend `NL.IMBAG.Pand.0644100002060634`. De kerk, consistorie en toren delen één BAG- en PDOK-pand. De BAG-contour omvat 612,82 m², waarvan 612,30 m² samenvalt met de modelvoet. Het symmetrische verschil is 2,60 m².
- Het referentiemaaiveld ligt op 1,16 m NAP. De nok van het schip komt uit rond 15,64 m NAP. De kappen van het schip, beide dwarsarmen, het koor en de consistorie volgen afzonderlijke gemeten dakvlakken.
- PDOK eindigt op circa 21,62 m boven zijn lokale basis, bij de bekroning van de torenschacht. De vorm van de spits volgt de historische doorsnedetekening en schuine foto’s. AHN meet 42,516 m NAP als hoogste rasterwaarde. De gemodelleerde kap eindigt op 41,86 m NAP zonder kruis of windvaan.
- De galmgaten, steunberen, het houten westportaal en het patroon van de gotische vensters zijn vereenvoudigd voor schaal 1:1000. De lijst rond de torenbekroning is opgenomen. De opengewerkte balustrade en de fijnste profielen zijn weggelaten.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie, de actuele luchtfoto, schuine bronfoto’s en de historische torendoorsnede. De westtoren met lange spits, het vijfzijdige koor, de dwarskap en de consistorie zijn gecontroleerd.

Het binaire STL-bestand meet 41,21 × 30,02 × 41,48 mm op 1:1000. Het bevat één gesloten schaal met 2.358 driehoeken. Iedere rand hoort bij twee vlakken. Een exacte toets van de als float32 opgeslagen hoekpunten vindt geen collineaire driehoeken. Er zijn geen steunvlakken nodig bij een overhanglimiet van 45°.

Genereren met `node scripts/generate-dorpskerk-ouderkerk-aan-den-ijssel.mjs`.

[Controlekaart](http://localhost:3000/kaart/51.93566/4.63474/200/1x1/0)

## Bronnen

- [Rijksmonument 31987](https://monumentenregister.cultureelerfgoed.nl/monumenten/31987)
- [De Krimpenerwaard, torendoorsneden en foto](https://www.dbnl.org/tekst/gron052krim02_01/gron052krim02_01.pdf#page=308)
- [Open Monumentendag](https://www.openmonumentendag.nl/monument/dorpskerk-ouderkerk-ijssel/)
- [Koninklijke Woudenberg, torenrestauratie](https://www.koninklijkewoudenberg.nl/koninklijke-woudenberg/restauratie-kerktoren-ouderkerk-a-d-ijssel/)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0644100002060634) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
