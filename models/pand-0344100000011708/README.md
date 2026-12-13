# Hoog Catharijne aan het Vredenburg (Utrecht)

Aan het Vredenburg loopt een rij hoge winkelpuien met bovenlichten aan
weerszijden van het portaal. Daarboven draaien drie lagen vensterparen de
hoek om naar de straat. Achter de entree loopt een dwarse lichtstraat naar
de golvende glaskap langs de hoogbouw. Op de binnenhof staat een U-vormige
opbouw rond een groep installaties.

Het model vervangt uitsluitend `NL.IMBAG.Pand.0344100000011708`. De plaatsing,
de verzonken voet en de hoofddelen van het bestaande ontwerp zijn behouden.

## Bestanden en generatie

- [Catalogus en plaatsing](pand-0344100000011708.json)
- [GLB in meters, Y omhoog](pand-0344100000011708.glb)
- [STL op 1:1000 in millimeters, Z omhoog](pand-0344100000011708-1-1000.stl)
- [Generator](../../scripts/generate-pand-0344100000011708.mjs)

Voer vanuit de hoofdmap beide opdrachten uit. De generator bevat alle
gegevens als constanten en gebruikt de gedeelde `efteling-kit.mjs`.

```sh
node scripts/generate-pand-0344100000011708.mjs
node scripts/generate-pand-0344100000011708.mjs --out reproduce
```

## Ligging en afbakening

De oorsprong is de BAG-hoek op RD (136190,106 m, 455988,250 m).
De lokale X-as volgt het rechte gevelvak naar het noordoosten, onder
29,6065° met RD-oost. De Y-as wijst naar het noordwesten.

De BAG geeft bouwjaar 1975 en een uitzonderlijk lange contour. Het plein
en de twee uitlopers vallen grotendeels buiten het bovengrondse volume van
de 3D BAG. De luchtfoto en het AHN bestrijken slechts 200 × 200 m. Waar ze
het plein dekken, is het straatoppervlak zichtbaar. De voet volgt daarom
de hele BAG-ring en ligt verzonken. De uitlopers zijn als ondergrondse
delen geïnterpreteerd. Hun werkelijke aanlegdiepte is onbekend.

Het laagste van acht DTM-punten langs de gevels ligt op 3,76 m NAP.
De modelbodem ligt op 0,72 m NAP en de bovenkant van de voet op 3,08 m NAP.
De plaatsingscorrectie van −3,04 m houdt de voet onder het bemonsterde
straatpeil. Op de losse print zijn ook de uitlopers zichtbaar.

De dakprojecties overlappen onder meer de BAG-panden met eindnummers
142418, 149422 en 142375. De gekromde koppen en de inspringing bij de
pleinentree zijn mede uit die contouren afgeleid. Bij gelijktijdige
weergave kunnen andere modellen delen van de gevels en daken afdekken.

## Raampartijen aan het plein

De 3D BAG knipt een deel van de pleinwand af op de grens van dit pand.
De lokale X-coördinaat van die grens verspringt van circa 95,15 naar
92,39 m. In het DSM loopt het dak aan weerszijden van de sprong door tot
ongeveer X = 96 m. Ook op de luchtfoto is de dakrand doorlopend. De
overlappende BAG-contour van pand 142375 ligt hier op X = 95,81 m.

De nieuwe pui volgt die doorlopende lijn over circa 72,5 m. De glasvlakken
liggen op X = 95,86 m, 0,39 m terug ten opzichte van de kozijnen. Aan de
straat is dezelfde opbouw gebruikt. Waar de eigen BAG-voet terugwijkt,
ondersteunt een schuin vlak de pui tot aan de etalagedorpel. Dit vlak is
een printvoorziening. De bovenbouw komt daar tot circa vier meter buiten
de eigen voet.

Vanaf het plein gezien staan er links van de ingang zeven dubbele
raamvakken en rechts drie. Elk vak heeft twee hoge etalageramen, een
horizontale regel, bovenlichten en een tweede rij hoge ramen. Boven de
gevelband wisselen brede en smalle vensters elkaar af. De as van het
portaal ligt op lokale Y = −31,37 m, midden in de uitsparing van pand
142375. Tussen de penanten liggen drie deurvelden onder een luifel.
Een tweede nis bevat zes bovenlichten. Deze indeling is geschat.

## Maten en vorm

| Onderdeel | Peil in m NAP | Modellering |
| --- | ---: | --- |
| Hoogbouw | 42,34 | Afgeronde koppen in facetten, dakzoom, twee dakbanen, verspringende kozijnkaders |
| Hoogste installatie | 44,16 | Vereenvoudigde kast op basis van lokale DSM-pieken rond 44,2 m |
| Glasstraat | 21,98–23,66 | Golvend langsprofiel met een veldmaat van circa 10,4 m, dwarsroeden en een aflopend uiteinde |
| Hofvleugels | 28,64 en 28,73 | Afzonderlijke daken, randen, hellende paneelgroepen en technische kasten |
| Galerijen | 25,51 en 25,54 | Terugspringende bovenlaag langs de tuin |
| Binnentuin en U-vorm | 19,47 en 22,18 | Hofdek met drie verbonden dakdelen en een open uitsparing in het midden |
| Dwarse lichtstraat | 19,99–20,88 | Enkel hellend vlak van circa 63 × 9,6 m met ribben |

De hoogte van de daken is in de lokale assen uit het DSM en de
LoD 2.2-dakvlakken bepaald. De peilen in de tabel zijn exclusief aangezet
reliëf. De luchtfoto geeft de indeling van de kappen en paneelvelden.

## Benaderingen en weggelaten onderdelen

- De werkmap bevat geen schuine gevelfoto's. De verdiepingshoogten, de
  onderverdeling van het glas en de vorm van de erkerkaders zijn daarom
  benaderingen. De achtergevel volgt de grens van deze registratie. Daar loopt
  het zichtbare complex in werkelijkheid gedeeltelijk door.
- De doorgangen zijn diepe blinde portalen met schuine bovendorpels.
  De binnenruimten en ondergrondse routes zijn dicht voor een print uit
  één stuk. De fijne glasroeden en afzonderlijke zonnecellen zijn tot
  bredere ribben en paneelgroepen samengevoegd.
- Aanplant, tuinpaden, losse inrichting, kleine dakdoorvoeren en leidingen
  zijn weggelaten. Ze zijn in de bronbeelden moeilijk van elkaar te
  onderscheiden of hebben te smalle vrijstaande details voor deze schaal.
- De lange BAG-lijnen zijn tot circa 6,5 cm vereenvoudigd. Het naaldvormige
  zuideinde is verbreed tot 0,98 m. Alleen bij deze punt loopt de afwijking
  van de oorspronkelijke begrenzing op tot 0,49 m.

## Controle

- De GLB is uit vier richtingen vergeleken met de meegeleverde CityJSON
  bij 30° elevatie. De voet en een doorsnede door de puien zijn in RD over
  de BAG en de luchtfoto gelegd. De vlakke voet meet 15.096,29 m² tegenover
  15.096,87 m² in de BAG.
- Voor 34.124 geldige DSM-cellen met een modelhoogte vanaf 10 m NAP
  is het hoogste modelvlak boven het celmiddelpunt vergeleken met het AHN.
  De mediane absolute afwijking is 0,13 m. Bij 86,3% is de afwijking
  maximaal 1 m. Vooral langs de gevels verandert de hoogte binnen één cel.
- Eén node `building:Vredenburg`, status `NoError`, één verbonden solid,
  genus 0 en 30.566 driehoeken. GLB en STL bevatten dezelfde driehoeken na
  asomzetting. Elke STL-rand komt tweemaal in tegengestelde richting voor.
  Geen driehoeken met nuloppervlak.
- De STL meet **169,48 × 423,40 × 43,44 mm**. Houd rekening met de benodigde
  bedlengte. De grootste overhang boven de vlakke voet is 42,31° uit de
  verticaal, onder de pleinwand. De middenstijlen op de etalages zijn
  0,92 mm breed. Bij de smalle opstand naast de glasstraat blijft tussen
  twee nissen 1,10 mm materiaal over.
- Een geometrische snijcontrole van de STL op 434 hoogten met 0,1 mm
  tussenruimte gaf 1.636 gesloten contouren. De kleinste breedte van een
  volledige contour was 0,95 mm. Dit meet geen plaatselijke wanddiktes.
  Er was geen printerslicer beschikbaar en er is geen proefprint gemaakt.
- De GLB, JSON en STL in de twee uitvoermappen zijn byte voor byte vergeleken.

## Bronnen

Alleen de vijf meegeleverde bestanden zijn gebruikt. De links volgen
`bronnen.json`.

- [PDOK BAG WFS, pandcontouren en bouwjaar](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136182.57,455905.6,136382.57,456105.6,EPSG:28992)
- [PDOK AHN DTM, maaiveld op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=400&HEIGHT=400)
- [PDOK AHN DSM, oppervlak op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=400&HEIGHT=400)
- [PDOK luchtfoto RGB, dakindeling op 0,16 m per pixel](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136182.57,455905.6,136382.57,456105.6&WIDTH=1250&HEIGHT=1250&FORMAT=image/png)
- [3D BAG, CityJSON van het pand, LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000011708)
