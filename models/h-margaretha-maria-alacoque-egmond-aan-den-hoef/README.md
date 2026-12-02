# H. Margaretha Maria Alacoque, Egmond aan den Hoef

De Hoeverkerk aan Herenweg 188 is de in 1923 in gebruik genomen rooms-katholieke kerk van Jan Stuyt. Het gebouw is nog in gebruik bij parochie Bron van Levend Water. De kerk, links geplaatste westtoren, ronde kooromgang en kleine aanbouwen vallen binnen BAG-pand `0373100000017500`. De aanliggende pastorie heeft een eigen BAG-nummer `0373100000018186`.

## Bronnen en maten

- [Parochie Bron van Levend Water](https://rk-bronvanlevendwater.nl/kerken/h-m-m-alacoque/) voor oorsprong, huidig gebruik en de indeling als kruiskerk met lage zijbeuken. [Egmond.nl](https://www.egmond.nl/rooms-katholieke-kerk-margaretha-maria-alacoque-65ce5c5823162f6eaffe4427), [bisdom](https://www.arsacal.nl/index.php?id=3284&p=contentitem) en de [jubileumfoto](https://flessenpostuitegmond.nl/r-k-kerk-egmond-aan-den-hoef-bestaat-dit-jaar-100-jaar/) tonen westgevel, portaal, toren en het kleine puntgeveltje achter op de nok.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000017500) voor de omtrek van ongeveer 684 m² en de dakvlakhellingen. [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de doorsnijdingen van de kap, de dakkapellen, de afgeronde kooromgang en het verschil tussen de aanbouwen en de pastorie.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. De gebruikte grondreferentie ligt op +3,30 m NAP. De grondmonsters liggen tussen +2,91 en +3,60 m NAP. Het schip heeft een nok rond +19,9 m NAP en de dwarsschipkappen rond +15,0 m NAP. Het kleine nokgeveltje geeft meetpunten rond +21,6 m NAP. Het hoogste gemeten rasterpunt op de westspits is +31,11 m NAP, net onder de geschatte modeltop op +31,52 m NAP.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. Het omvat de vierkante westtoren met ingesnoerde naaldspits, de diepe boognis in de bakstenen topgevel, het vooruitstekende portaal, de lessenaarsdaken, drie dakkapellen per dakzijde en het ronde koor met lagere omgang. De hoogte en knik van de scherpste spitspunt, de gevelopeningen, het portaal, de dakkapellen en aansluitingen van kleine aanbouwen zijn geschat uit de foto's, luchtfoto en lokale hoogteprofielen. De twee zijden van de opening in het nokgeveltje zijn als blinde nissen uitgevoerd. De haan en fijne raamroeden zijn vereenvoudigd voor schaal 1:1000.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-h-margaretha-maria-alacoque-egmond-aan-den-hoef.mjs`. Het GLB heeft één gesloten node `building:kerk` van 3166 driehoeken. Het model meet 37,86 × 27,61 m en reikt van −0,64 tot +28,22 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 37,86 × 27,61 × 28,86 mm met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component, heeft genus 0 en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie, de bronfoto's van de westzijde en luchtfoto's van de achterbouw en het koor.

[Controlekaart](http://localhost:3000/kaart/52.62011/4.65084/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/105129/514985/1:1000/1x1/0?size=200) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
