# St. Josephkerk (Biezenmortel)

De neoromaanse kerk aan de Capucijnenstraat hoort bij het voormalige kapucijnenklooster Bonaventura, nu De Beukenhof. De kapucijnen begonnen in 1919 met het klooster. De eerste steen van de kerk dateert uit 1920 en de kerk kwam in 1921 in gebruik. Op 7 juli 2019 werd er de laatste mis gevierd. De gemeente beschrijft het complex als gemeentelijk monument. [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-sint-josephkerk-in-biezenmortel) · [Kloosterroute Erfgoed Tilburg](https://erfgoedtilburg.nl/upload/items/2-fietsroutes-OMD-Boekje-Kloosterroute-v5.pdf#page=10) · [Foto eerste steen](https://commons.wikimedia.org/wiki/File:Kapucijnenklooster_(Biezenmortel)_02._Eerste_steen_uit_1920.jpg)

## Plaats en opbouw

De RD-oorsprong ligt op (140494, 404153). De lokale X-as volgt de schipnok richting de ingang aan de Capucijnenstraat, onder 5,555° ten opzichte van RD-oost. Het landmark vervangt het volledige kerk-pand `NL.IMBAG.Pand.0788100000000428`. De westelijk doorlopende kloostervleugels horen bij `NL.IMBAG.Pand.0788100000000106`. Het hart van de dakruiter ligt op die aansluitende kloosternok op circa lokaal X −18,55, Y −1,64 m, ruim ten westen van de kerkgrens op circa X −15,05 m. Het kloosterpand blijft in de webshop zichtbaar met zijn bestaande PDOK-weergave. Die toont de ruiter als een sterke vereenvoudiging van de stenen galmgeleding en leien naald. [Kerk-pand in 3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0788100000000428) · [Klooster-pand in 3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0788100000000106) · [Zijaanzicht met ruiter](https://commons.wikimedia.org/wiki/File:Kapucijnenklooster_(Biezenmortel)_03._Zijaanzicht_op_de_kerk.jpg)

De generator assembleert het lange zadeldak, de korte afschuining voor de topgevel, de inlopende zuidelijke dwarse kap, de platte noorduitbouw, de lage zijvleugels en het portaal met zijn eigen kap. Vijf drieledige raamgroepen kenmerken de open noordflank. Aan de binnenhofzijde staan drieledige lage vensters onder rechte bovenlichten. De straatgevel heeft twee rondboogvensters, een rondboogfries, een klok en een nis met vereenvoudigd reliëf van Sint Joseph. [Voorgevel](https://commons.wikimedia.org/wiki/File:Biezenmortel_Beukenhof.jpg) · [Flankfoto Leo Geerts, 2013](https://breda-en-omgeving.nl/fotos-biezenmortel.htm) · [Binnenplaats](https://commons.wikimedia.org/wiki/File:Kapucijnenklooster_(Biezenmortel)_07._Binnenplaats.jpg) · [Gevelbeeld](https://tilburgwijzer.nl/kunstwerk/beeld-sint-jozef-met-het-kind-biezenmortel-capucijnenstraat/)

Het model gebruikt +8,82 m NAP als maaiveld. De schipnok ligt rond +27,64 m, de platte noorduitbouw rond +19,17 m, de lage westvleugel rond +14,70 m en de portaalnok rond +14,49 m. Een funderingsmarge van 0,55 m verbindt de kerk met het maaiveld in de kaart. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

## Geschat en vereenvoudigd

De precieze breedtes, hoogtes en diepte van de vensters, het fries, de beeldnis, de klok en het poortkader zijn uit foto’s benaderd. De plaats en hoogte van de twee kleine schoorstenen zijn fotogrammetrisch benaderd. De afgeschermde westelijke gevels volgen de BAG-contour en de gemeten dakvlakken, met schematische vensters. De langsdakgoot, het metselwerk, het fijne beeldhouwwerk, de klokwijzers en de raamroeden zijn als reliëf samengevat of wegens hun afmetingen weggelaten.

## Controle

[Bekijk de kerk op de kaart](http://127.0.0.1:3000/kaart/rd/140493.96/404152.74/1:380/1x1/359.84)

Vier schuine richtingen zijn naast echte foto’s, de oorspronkelijke 318 PDOK-driehoeken en het model beoordeeld. De vergelijking toont de nieuwe geveldetails, het portaal en de overeenkomstige kloosteraansluiting. De mediane absolute afwijking per dakdeel tegenover geselecteerde AHN-punten varieert van 0,03 tot 0,06 m. Veertien paren dakpunten rond de aansluiting op het bestaande klooster geven een mediaan absoluut hoogteverschil van 0,04 m en een maximum van 0,07 m.

De STL op 1:1000 meet 51,10 × 18,67 × 21,21 mm. De STL op 1:100 meet 511,04 × 186,70 × 212,10 mm. GLB en STL’s bestaan elk uit één gesloten volume met 7.900 driehoeken. De objectieve facetcontrole vond geen overhang boven 45° buiten het grondvlak. De V2- en V3-controles produceerden op beide schalen 0 mm³ steun. Een tweede generatie produceerde hetzelfde GLB, manifest en beide STL’s byte voor byte.

## Reproductie

Voer dit uit vanuit de hoofdmap van `nederprint-landmarks`.

```sh
node scripts/generate-st-josephkerk-biezenmortel.mjs
```

Kaartlaag aan en uit vergeleken. De proefexport op 1:1000 van 100 × 100 mm bevat de hele kerk en behoudt het aparte PDOK-paviljoen van het klooster met zijn dakruiter. V3 op 45° geeft geen steunobject voor de kerk. Bambu Studio gaf met nozzle 0,4 mm, lagen van 0,2 mm en steun uit 106 lagen tot 21,2 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/140493.96/404152.74/1:380/1x1/359.84)
