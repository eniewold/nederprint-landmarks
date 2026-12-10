# Sint-Bonifatiuskerk (Dokkum)

Landmark van de neogotische driebeukige kruisbasiliek van P.J.H. Cuypers aan de Hoogstraat, rijksmonument 13139. De klokkentoren staat in de hoek tussen de zuidelijke transeptarm en het koor. Bij de westgevel staat een kortere achtzijdige traptoren.

## Bestanden en plaatsing

- De GLB is één gesloten gebouwvolume in meters. De oorsprong is RD (195658,864; 593451,190). De X-as loopt circa 5° ten zuiden van oost, van de westgevel naar het koor.
- De catalogus-JSON vervangt BAG-pand `0058100000213614`. NAP +5,558 m is de terugvalhoogte voor het maaiveld.
- De STL is op 1:1000, met een vlakke onderkant. Afmetingen 38,6 × 23,1 × 46,8 mm.
- Genereer opnieuw met `node scripts/generate-sint-bonifatiuskerk-dokkum.mjs`.

## Bouwvorm en bronnen

De ingesnoerde spits van de grote toren heeft afzonderlijke dakvlakken. De gepubliceerde hoogte van de klokkentoren is 47 m. De DSM-uitsnede bevat een hoogste meting op NAP +51,64 m, circa 46,08 m boven het maaiveld. De modelspits zonder kruis is 46,52 m hoog. De aansluiting tussen romp en spits is afgeleid uit de nog zichtbare AHN-profielen en de gevelbeelden. Voor de traptoren is de gepubliceerde hoogte van 22 m gebruikt.

Het middenschip, de zijbeuken, dwarskap, het veelhoekige koor en de sacristie volgen afgeleide dakvlakken. Zes grotere dakkapellen zijn als aparte bouwdelen opgenomen. De toren-, gevel- en kooropeningen zijn blinde nissen. Kleine dakkapellen bij de transepten, kruis, windvaan en dun metselreliëf zijn weggelaten of vereenvoudigd vanwege printschaal.

- [Rijksmonumentenregister 13139](https://monumentenregister.cultureelerfgoed.nl/monumenten/13139)
- [Stichting Behoud Bonifatiuserfgoed, bouwhistorie](https://behoudbonifatiuserfgoed.nl/Bonifatiuserfgoed.html)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000213614), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0 voor de kerk. De STL is geometrisch gecontroleerd. De RD-voetafdruk heeft 99,69% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 genereert op 1:1000 G-code zonder steunmateriaal met een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
