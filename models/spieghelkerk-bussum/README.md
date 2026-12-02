# Spieghelkerk (Bussum)

De kerk aan de Nieuwe ’s-Gravelandseweg 34 is een ontwerp van Theo Rueter
uit 1924 en werd in 1925 in gebruik genomen. De kruisvorm, steile daken,
metselwerkdetails en gelede toren horen bij de vroege Amsterdamse School.
De kerk staat sinds 2000 als rijksmonument 513251 geregistreerd. De huidige
vorm omvat ook het Spieghelhuis, in 2017 toegevoegd naar een ontwerp van
VOCUS architecten, met een laag glazen tussenlid.

## Ligging en maatvoering

- Het model vervangt BAG-pand `0381100000114118`. De kerk, de ingebouwde
  toren en het Spieghelhuis vallen samen binnen dit ene pand. De
  erfafscheiding en het aparte pand aan de zuidkant blijven buiten het model.
- RD-oorsprong `[139068, 476385]`. De lokale X-as volgt de lengtenok naar
  de voorgevel. Het model dekt 623,44 m² van 626,89 m² BAG-grondvlak
  (99,45%). De afwijkingen zitten vooral in de vereenvoudigde inspringingen
  tussen en langs aanbouwen, portieken en pilasters.
- De modelvoet ligt op NAP +2,57 m. De mediaan van dertien geldige
  AHN-DTM-monsters langs de kerk is +2,718 m. De catalogus gebruikt een
  plaatsingscorrectie van −0,15 m om het niveau langs het voorplein te
  benaderen.
- De twee hoge nokken liggen rond +16,2 m NAP. De drie geknikte hoekkappen
  hebben toppen tussen +10,2 en +12,5 m NAP. De vergaderzaal aan de
  noordzijde ligt op ongeveer +10,55 m NAP en het afzonderlijke portiek
  op +8,72 m NAP. Het Spieghelhuis heeft een vlak dak omstreeks +9,16 m
  NAP en het tussenlid ligt tussen +6,24 en +6,42 m NAP.
- Het hoogste AHN-DSM-monster op de spits is +28,25 m NAP. De modeltop
  ligt bij lokaal `[8.89, 2.65]`. In de punt van de spits is de dunne
  metalen bekroning weggelaten.

## Model en afdruk

Het model volgt de dakvlakken van de kruisarmen en hun lagere hoekdelen.
Aan de oostgevel zijn de zes rondbogen van de voorbouw, twee groepen van
drie rondboogvensters en het bredere noordelijke portiek opgenomen.
Aan de zijgevels zijn de getrapte venstergroepen, lagere aanbouwen
en steunberen uitgewerkt. In het westen sluit de gemetselde nieuwbouw
via het lage tussenlid met daklicht aan op de oude kerk.

De maten van de arcade, rondboogvensters, dakknikken, portieken en
metselwerkdetails zijn geschat met de gevelaanzichten en foto’s van VOCUS.
De maten van de verjongingen, vier hoekpijlers, stenen uitkragingen en
kromming van de spits komen uit die aanzichten in combinatie met AHN.
Open arcades, galmgaten, raamstijlen en beglazing zijn op printschaal als
ondiep reliëf uitgevoerd. Dunne ornamenten, metselwerkvoegen en hekwerk
zijn weggelaten.

De STL meet op 1:1000 30,32 × 25,20 × 25,68 mm en bevat één gesloten
lichaam met 3.526 driehoeken. De generator controleert op één verbonden
volume en neerwaartse vlakken die steun vragen. Het GLB gebruikt meters en
de node `building:kerk-en-spieghelhuis`.

[Controleer op de kaart](http://localhost:3000/kaart/52.27524/5.15375/200/1x1/0)
of de gelede toren in de inspringende hoek naast de arcade staat en of het
lage tussenlid het Spieghelhuis aan de achterzijde zichtbaar verbindt.

## Bronnen

- [Rijksdienst voor het Cultureel Erfgoed, rijksmonument 513251](https://monumentenregister.cultureelerfgoed.nl/monumenten/513251)
- [Spieghelkerk Bussum, bouwgeschiedenis en Spieghelhuis](https://www.spieghelkerk.nl/geschiedenis/)
- [VOCUS architecten, gevelaanzichten en foto’s van de uitbreiding](https://www.vocus.nl/projecten/42/uitbreiding-spieghelkerk-bussum/)
- [BAG van PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000114118)
- [AHN-DTM en -DSM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.27524/5.15375/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
