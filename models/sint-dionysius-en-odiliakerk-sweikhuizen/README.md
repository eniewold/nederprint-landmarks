# Sint-Dionysius en Odiliakerk (Sweikhuizen)

De Sint-Dionysius en Odiliakerk aan Kerkstraat 2 is gebouwd in 1739 en staat in het rijksmonumentenregister als nummer 33369. Het westfront en het oorspronkelijke schip stammen uit die bouwfase. Naar ontwerp van Joseph Franssen kwamen in 1953–1954 het dwarsschip, het driezijdige koor en de noordelijke sacristie tot stand. [Rijksmonumentenregister 33369](https://monumentenregister.cultureelerfgoed.nl/monumenten/33369), [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/sweikhuizen/dionysius-en-odilia), [Kerkenvisie Beekdaelen](https://beekdaelen.bestuurlijkeinformatie.nl/Document/View/bf1cc17b-307e-4428-9f55-bd51e5780ca7#page=40)

## Bestanden

- `sint-dionysius-en-odiliakerk-sweikhuizen.glb` bevat één verbonden `building:kerk`-node in meters.
- `sint-dionysius-en-odiliakerk-sweikhuizen.json` koppelt het model aan BAG-pand `0962100000204177`.
- De binaire STL’s op 1:1000 en 1:100 gebruiken millimeters met de onderkant op Z=0.
- `scripts/generate-sint-dionysius-en-odiliakerk-sweikhuizen.mjs` genereert het model, het catalogusitem en beide STL’s.

## Positie en bouwdelen

De oorsprong ligt bij RD [187282, 329388]. De lokale X-as loopt onder −19,86° ten opzichte van RD-oost langs de nok van het westfront naar het koor. Het terreinanker ligt op circa NAP +78,93 m. Het laagste buitenpeil bij het westfront is bepalend voor de kaartplaatsing. De voet loopt nog 0,55 m onder het terreinanker.

De kappen bestaan uit dakvlakken op de afzonderlijke contouren van schip, dwarsschip, koor, sacristie en lage nevenruimten. De dwarse nok kruist het langsdak en eindigt aan beide zijden in een schild. Het koor heeft drie schuine dakvlakken boven de drie gevelvlakken. De beide kleine zijportalen hebben lage eigen kappen. Het model bevat de ronde koorvensters, de rondboogvensters op beide langsgevels, twee noordelijke dakkapellen, de noordelijke sacristie en de gemetselde schoorsteen naast het koor.

Het westfront heeft gezwenkte schouders en een driehoekig middenfronton. Een dubbele rondboog markeert de ingang. Het oculus, het ingelijste kruisigingsreliëf, de wijzerplaat en de dwarslijsten zijn als reliëf opgezet. Het model heeft een achtkante dakruiter met vier stroken galmnissen per zijde en een gelede leien spits. De langsnok, dwarsnok en koortop liggen rond NAP +90,13 tot +90,17 m. De spits eindigt op NAP +96,694 m.

## Schattingen en vereenvoudiging

De BAG bepaalt de gebouwcontour. AHN5 en 3D BAG bepalen de hoofdhoogten en dakvlakken. De kromming en dikte van de gevelschouders, uitkraging van de goot, raamposities en -dieptes, details van de kleine bijdaken, geleding van de ruiter en schoorsteenbreedte zijn geschat uit de foto’s en waar mogelijk vergeleken met AHN. Het achterste deel van de sacristie is deels aan het zicht onttrokken. De contour en kap volgen daar de orthofoto en 3D BAG. De spitspunt is op printschaal licht afgeplat. Het fijne metaalwerk op de ruiter en aan het koor, klokwijzers, vensterroeden, losstaande beelden, tegels en metselvoegen zijn weggelaten.

## Controle

Het model bevat 3.278 driehoeken in één gesloten volume. De 1:1000-STL meet 29,564 × 19,018 × 18,314 mm. De geometrie blijft op beide schalen binnen de 45°-overhanggrens. V2 en V3 berekenen op beide schalen 0,0 mm³ steun. De modelvoet dekt 99,986% van de BAG-contour. Van de 1.409 gemeten AHN5-cellen op de BAG-voet ligt 91,2% binnen 1 m en 96,4% binnen 2 m van de modelhoogten. De visuele vergelijking gebruikt vier fotokanten en de rechtstreeks uit de kaart uitgelezen PDOK-reconstructie. [Controlekaart](http://localhost:3000/kaart/50.95328/5.84660/200/1x1/0)

## Bronnen

- [Westfront en flanken op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Dionysius_en_Odiliakerk_(Sweijkhuizen)) en [foto’s en bouwgeschiedenis bij Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/sweikhuizen/dionysius-en-odilia).
- [BAG-pand](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0962100000204177), [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0962100000204177), [AHN5](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) en [orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De 3D-kaart toont de achtkante dakruiter en driezijdige koorsluiting met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kerkobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 92 lagen tot 18,4 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187281.77/329387.31/1:380/1x1/0.36)
