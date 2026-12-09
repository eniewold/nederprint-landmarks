# De Opgang (Emmen)

Wijkkerk aan de Mantingerbrink 199 in Bargeres. De BAG dateert het gebouw uit 1976. De Hervormde Orgelcommissie beschreef het nieuw gebouwde kerkgebouw op 27 oktober 1976. De protestantse gemeente gebruikt de kerk nog.

## Plaatsing en bestanden

De oorsprong is RD [256338, 532139]. De lokale X-as volgt onder +1,81° de lange rechte gevel. Het referentiemaaiveld ligt op NAP +20,10 m. De hoogste dakrand van de kerkzaal meet circa NAP +27,65 m en de platte daken van de lagere zalen NAP +23,34 m.

- `de-opgang-emmen.glb` bevat één gesloten gebouwvolume in meters.
- `de-opgang-emmen.json` legt positie, oriëntatie en BAG-pand 0114100000212051 vast.
- `de-opgang-emmen-1-1000.stl` is de binaire printversie van 35,6 × 36,1 × 7,9 mm.
- `scripts/generate-de-opgang-emmen.mjs` genereert de bestanden uit vaste maten.

## Modelopbouw en schattingen

De kerkzaal heeft een doorlopend lessenaarsdak met een hoge lichtgevel. De lagere zalen en foyer zijn afzonderlijke bouwdelen met een plat dak. Een smal verbindingsdak loopt schuin af vanaf de hoge zaal. Het L-vormige dakdetail en de grootste installatiedelen komen uit de luchtfoto en het AHN.

De gevelnissen, de hoge lichtstrook en de doorgang bij de westelijke luifel zijn uit foto's benaderd. De luifel heeft een schuine onderkant en verdikte randen voor afdrukken op 1:1000. De kleinere dakinstallaties en het ritme van de ramen aan de minder goed gefotografeerde zijden zijn vereenvoudigd. Dunne kozijnverdelingen, losse vlaggenmasten, naambord en hek- en tuinwerk zijn weggelaten.

## Controles

De generator controleert dat de kerk uit één gesloten manifold bestaat. De STL heeft genus 0 en 710 driehoeken. De controle op vlakken die meer dan 45° neerwaarts wijzen vond boven de bodem geen vlak groter dan 0,01 m².

## Bronnen

- [Protestantse Gemeente De Opgang](https://deopgang-emmen.nl/contact/) en [archiefbeschrijving en gevelbeeld](https://www.orgelsindrenthe.nl/nederlands/emmen22.html)
- [Reliwiki](https://reliwiki.nl/index.php/Emmen,_Mantingerbrink_199_-_De_Opgang) en [OpenStreetMap](https://www.openstreetmap.org/way/257967564)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0114100000212051), [AHN Dataroom](https://www.ahn.nl/dataroom) en [PDOK Luchtfoto RGB](https://www.pdok.nl/introductie/-/article/pdok-luchtfoto-rgb-open-)

