# Broerekerk (Bolsward)

Landmark van de voormalige kloosterkerk aan het Broereplein in Bolsward, rijksmonument 9807. Het model toont de resterende muren en de toestand met de glazen kap uit 2006.

## Bestanden en plaatsing

- De GLB is één gesloten gebouwvolume in meters. De RD-oorsprong ligt op (164247,510; 563905,443). De X-as loopt circa 2,38° ten noorden van oost, langs de gevels naar de koorsluiting.
- De catalogus-JSON vervangt BAG-pand `0064100000128036` en gebruikt NAP +1,85 m als terugvalhoogte voor het maaiveld.
- De STL is op 1:1000, met een vlakke onderkant. Afmetingen 44,7 × 20,9 × 19,2 mm.
- Genereer opnieuw met `node scripts/generate-broerekerk-bolsward.mjs`.

## Bouwvorm en bronnen

De westgevel heeft een getrapte top en blind uitgewerkte gotische vensters. De lagere zijbeuken, aanbouw, langsvensters en koorsluiting zijn op de BAG-voetafdruk en luchtfoto ingepast. De glazen overkapping is een massieve volumesuggestie met het tongewelfprofiel dat bouwer Octatube beschrijft. Het glas is grotendeels onbetrouwbaar in het AHN door doorkijk. Daarom is het dwarsprofiel gereconstrueerd uit de draaglijn, de bruikbare hoogtepunten en de foto's. De nok op NAP +19,8 m is een schatting. De afgeschuinde beëindiging volgt de koorsluiting.

De historische geveltop, het dakprofiel en de zijbeuken blijven herkenbaar. Fijne staalribben, glasnaden, traceringen en losse objecten zijn weggelaten voor deze schaal. De brandruïne met kap is als gebouwvolume gemodelleerd, zonder zichtbaar interieur.

- [Rijksdienst voor het Cultureel Erfgoed, monument 9807](https://kennis.cultureelerfgoed.nl/index.php/Monumentkenmerken/9807)
- [Octatube, projectbeschrijving en foto's](https://www.octatube.nl/nl_NL/project-item.html/projectitem/28)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:Broerekerk_(Bolsward))
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0064100000128036), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0 voor de kerk. De STL is geometrisch gecontroleerd. De RD-voetafdruk heeft 99,87% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 genereert op 1:1000 G-code zonder steunmateriaal met een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
