# Woon- en winkelblok Vredenburg (Utrecht)

Het bouwblok uit 2012 heeft een daktuin boven de winkelruimten. De lange
noordvleugel komt één woonlaag boven de andere drie vleugels uit. Het model
valt in de categorie `stadspand` vanwege de combinatie van winkels, woningen
en andere functies in één BAG-pand. De titel beschrijft de ligging en het gebruik.

## Bestanden en plaatsing

- [GLB voor de kaart](pand-0344100000136388.glb) in meters, Y omhoog, met één node `building:Vredenburg met daktuin`.
- [Catalogus](pand-0344100000136388.json) met RD-plaatsing, maten en bron-URL's.
- [Binaire STL op 1:1000](pand-0344100000136388-1-1000.stl) in millimeters, Z omhoog, circa 70,55 × 59,83 × 26,64 mm.
- [Generator](../../scripts/generate-pand-0344100000136388.mjs) met alle maten en meetpunten als constanten.

De oorsprong op RD (136285, 456078) ligt op maaiveld onder de daktuin.
De X-as loopt van de westhoek naar de oosthoek van de noordgevel, 6,02°
ten noorden van oost. De Y-as staat daar 90° linksom op. De onderkant is
vlak op z = 0. Tien meetpunten langs de vier straten geven in het AHN-DTM
3,64 tot 3,75 m NAP. De generator rekent met 3,65 m NAP en een inbedding
van 0,20 m. Alleen `NL.IMBAG.Pand.0344100000136388` wordt vervangen.
Het omringende terrein blijft behouden.

## Vorm en metingen

De 58 verschillende hoekpunten uit de BAG bepalen de voet. Elke zijde heeft
een eigen assenstelsel langs de gevel. De onderstaande lengten zijn tussen
de hoofdhoeken gemeten, zonder de retouren van de erkers.

| Zijde | Lengte | Bouwdelen |
| --- | ---: | --- |
| Noord | 70,36 m | Vier brede erkers, getrapte terrassen en een extra woonlaag die bij de oostelijke erker doorloopt tot aan de straat |
| West | 64,24 m | Vijf smallere erkers, twee uitbouwen aan het hof en een terugliggende kopgevel |
| Zuid | 45,24 m | Twee brede erkers met een lange pui ertussen, twee rijen paneelgroepen en een dakopbouw aan het hof |
| Oost | 40,79 m | Twee uitbouwen, een terugspringende bovenverdieping en paneelgroepen die de richting van deze vleugel volgen |

De dakvorm volgt dwarsprofielen van het AHN-DSM en dakvlakken uit 3D BAG
LoD2.2. De tuin ligt op 13,56 m NAP, de verhoogde plantvakken op 14,10 m
en de eerste terrassen op 22,48 m. De lage daken lopen van circa 25,35 tot
26,10 m NAP. De drie hellende vlakken stijgen naar het hof met 5,1 tot
5,8 cm per meter. Het noorddak stijgt van circa 28,38 tot 28,71 m NAP.
De opbouwen steken tot 30,09 en 27,46 m NAP boven de twee lange vleugels
uit. Hun maten zijn ontleend aan vlakken 439 en 444 in de meegeleverde
LoD2.2-geometrie. De schuine vlakken zijn met planvergelijkingen gesneden.

## Benaderingen en weggelaten onderdelen

- De luchtfoto beslaat 200 × 200 m bij 1250 × 1250 pixels. De ligging van de
  erkers volgt de BAG. De verdeling van de panelen en donkere dakvelden
  volgt de foto. De laatste zijn als ondiep verzonken vlakken weergegeven.
  De tien paneelgroepen liggen als reliëf op het dak. Losse panelen,
  montagerails, daknaden en kleine ontluchtingen zouden op schaal samenvallen.
- Er waren geen schuine straatfoto's in de werkmap. De raamverdeling,
  verdiepingshoogten en vier portieken zijn schattingen op basis van de
  gevelbreedten, het gebruik en de terraspeilen. De brede erkers hebben
  driedelige kozijnen, de smallere erkers één of twee lichten. De terugliggende
  gevels hebben gekoppelde vensters met verschillende borstweringen.
  Ook de vier hofgevels en de dakverdiepingen hebben vensternissen.
- De winkelpuien en dubbele deuren zijn blind uitgevoerd. De bronnen geven
  geen uitsluitsel over een doorgang door het blok. Het hof ligt boven een
  doorlopende winkelvoet. De twee dakopbouwen zijn als compacte schachtkoppen
  geïnterpreteerd. Er zijn geen afzonderlijke torens of steile kappen zichtbaar.
- Vier plantvakken en twee afgeronde accenten vatten de hoogteverschillen in
  de tuin samen. Fijne begroeiing, losse balkonhekken, dunne kozijnroeden en
  straatmeubilair zijn weggelaten vanwege de printschaal of hun ligging buiten
  het pand.

## Controle

Beide opdrachten zijn vanuit de werkmap uitgevoerd.

```sh
node scripts/generate-pand-0344100000136388.mjs
node scripts/generate-pand-0344100000136388.mjs --out reproduce
```

- De GLB, catalogus-JSON en STL waren per bestand bytegelijk in de twee uitvoermappen.
- De GLB is schuin bekeken vanuit vier richtingen naast de lokale 3D BAG-reconstructie.
  De terugrekening van de 58 voetpunten naar RD wijkt minder dan 0,001 m van de BAG af.
  De vier hoofdhoeken vallen op de luchtfoto bij benadering op pixels (789, 607),
  (352, 653), (551, 1002) en (796, 862), gerekend vanaf linksboven.
- Op 11.808 geldige DSM-celcentra binnen het model is het bovenste GLB-vlak
  vergeleken met de gemeten hoogte. De mediane absolute afwijking is 0,13 m.
  Bij 9.459 punten is het verschil kleiner dan 1 m. Vooral langs dakranden
  en terugspringende gevels kunnen de verschillen enkele meters bedragen.
- Manifold meldt `NoError`, één deel, genus 0 en 10.462 driehoeken. De GLB en
  STL bevatten dezelfde driehoeken. Elke STL-ribbe heeft twee tegengesteld
  gerichte buren. Geen driehoek heeft oppervlakte nul.
- De grootste overhang boven de vlakke voet is 42,64° naar boven afgerond,
  gemeten vanaf de verticaal. De nissen sluiten met schuine bovendorpels.
  De stijlen tussen de erkerlichten zijn ten minste 0,93 mm breed op schaal.
  Ondieper reliëf wordt over de hele rug gedragen door de massieve gevel of het dak.
  Een programmatische doorsnedecontrole om de 0,1 mm leverde op alle 266
  onderzochte hoogten gesloten contouren op. Er is geen fysieke proefprint gemaakt.

## Bronnen

De URL's komen uit `bronnen.json`. Voor de modellering zijn de lokale bestanden gebruikt.

- [Kadaster via PDOK, BAG-panden](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136189.78,456003.74,136389.78,456203.74,EPSG:28992) voor de RD-contour, het bouwjaar en de functies.
- [AHN via PDOK, DTM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=400&HEIGHT=400) voor de maaiveldpunten.
- [AHN via PDOK, DSM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=400&HEIGHT=400) voor dakprofielen, terrassen en daktuin.
- [PDOK, actuele orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor de dakindeling en de omgeving.
- [3DBAG, TU Delft en 3DGI, LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000136388) voor vlakrichtingen, dakhoogten en de vergelijking van het silhouet.
