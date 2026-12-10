# Sint-Michaëlskerk (Harlingen)

Landmark van de neogotische kruisbasiliek van Alfred Tepe aan de Zuiderhaven 75, gebouwd in 1880–1881. De kerk en enkele aangrenzende bouwdelen vormen samen één BAG-pand.

## Bestanden en plaatsing

- De GLB is één gesloten gebouwvolume in meters. De oorsprong is RD (157057,400; 576190,256). De X-as loopt ongeveer 9,6° ten oosten van noord, van de toren naar het koor.
- De catalogus-JSON vervangt BAG-pand `0072100000288896`. NAP +1,501 m is de terugvalhoogte voor het maaiveld.
- De STL is op 1:1000, met een vlakke onderkant. Afmetingen 59,5 × 32,3 × 57,0 mm.
- Genereer opnieuw met `node scripts/generate-sint-michaelskerk-harlingen.mjs`.

## Bouwvorm en bronnen

De ingesnoerde naaldspits bestaat uit afzonderlijke dakvlakken. Het oorspronkelijke meetgat aan de zijkant is opgevangen met het overgebleven hoogteprofiel, de luchtfoto en het silhouet. Het hoogste betrouwbare DSM-punt binnen de torenvoet ligt op NAP +58,17 m. De modelnok van het middenschip ligt op NAP +26,74 m. De plaats en daklijnen van de lagere aanliggende bouwdelen zijn uit de luchtfoto en 3D BAG afgeleid.

De kruisvorm, driezijdige dwarsarmen, koorsluiting, steunberen, kapellen, lagere aansluithuizen en achtkantige traptoren zijn afzonderlijk opgebouwd. Lancetvensters en galmgaten zijn als blinde nissen uitgevoerd. Kleine dakkapellen, kruis, windvaan en metselreliëf zijn voor deze schaal weggelaten. De precieze knikhoogte in de naaldspits en enkele geveldetails zijn geschat.

- [Rijksmonumentenregister 20786](https://monumentenregister.cultureelerfgoed.nl/monumenten/20786)
- [3D BAG-geometrie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0072100000288896)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0 voor de kerk. De STL is geometrisch gecontroleerd. De RD-voetafdruk heeft 99,61% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 genereert op 1:1000 G-code zonder steunmateriaal met een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
