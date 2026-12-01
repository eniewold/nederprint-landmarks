# Sint-Nepomucenuskapel (Thorn)

De huidige Sint-Nepomucenuskapel aan het Lindepad is omstreeks 1900 gebouwd. Zij volgt een kapel die het Thornse kapittel in 1742 liet stichten bij Casino en Wilhelminalaan. In 2010 herstelde de Stichting Kruisen en Kapellen Thorn de gevelbekroningen met een klokkentuit op de voorgevel, een stenen kruis op de achtergevel en vier koperen pinakels. De kapel is op 6 juni 2010 opnieuw ingezegend. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/nepomucenuskapel-thorn), [Restauratieverslag Stichting Kruisen en Kapellen](https://www.kruisenenkapellenlimburg.nl/files/3892/k%26k-nummer%2B47.pdf#page=15)

## Bestanden

- `sint-nepomucenuskapel-thorn.glb` bevat één verbonden `building:kapel`-node in meters.
- `sint-nepomucenuskapel-thorn.json` koppelt het model aan BAG-pand `1641100001088646`.
- De binaire STL’s op 1:1000 en 1:100 gebruiken millimeters met de onderkant op Z=0.
- `scripts/generate-sint-nepomucenuskapel-thorn.mjs` genereert het model, het catalogusitem en beide STL’s.

## Positie en bouwdelen

De oorsprong ligt bij RD [186510, 352969]. De lokale X-as loopt onder +82,17802° ten opzichte van RD-oost langs de nok naar de noordelijke ingang. Het terreinanker ligt rond NAP +30,72 m en de modelvoet loopt 0,33 m onder dit peil.

Het zadeldak volgt de gemeten dakvlakken. De beide topgevels steken iets boven de dakvlakken uit en dragen op de hoeken gemetselde pinakelvoeten. De klokkentuit bij de noordgevel heeft een zadeldakje, een galmopening in reliëf en een printbare naald. De zuidgevel draagt het stenen kruis en heeft een kleine uitspringende halfronde koornis onder een eigen dakvlak. De voorgevel bevat twee getrapte hoekberen, een spitsboogportaal en twee smalle spitsboogvensters. Iedere zijgevel heeft drie lancetten, waarvan het raam dicht bij de ingang langer is.

De hoofdnok ligt rond NAP +35,09 m. De klokkenbekroning en het stenen achterkruis eindigen in het model op respectievelijk NAP +36,87 m en +36,19 m.

## Schattingen en vereenvoudiging

De BAG bepaalt de rechthoekige hoofdomtrek. AHN5 en 3D BAG bepalen de hoofdnok, dakvlakken en buitenpeilen. De vorm en maatvoering van de klokkentuit en zijn naald, de koornis, steunberen, raam- en poortnissen en stenen kruis zijn geschat uit de foto’s. De spits heeft een klein eindvlak. Het kruis is iets verdikt, de onderkanten van de armen zijn afgeschuind en het staat circa 0,12 m binnen de achterwand. De gemetselde pinakelvoeten blijven herkenbaar. De fijne koperen pinakels, het traliewerk, metselwerkdetails en het omliggende plaveisel zijn weggelaten.

## Controle

Het model bevat 1.622 driehoeken in één gesloten volume. De 1:1000-STL meet 5,730 × 3,240 × 6,480 mm. Op beide schalen zijn er nul facetten boven de 45°-overhanggrens en berekenen V2 en V3 0,0 mm³ steun. De modelvoet dekt 99,979% van de BAG-contour. Van de 62 geldige AHN5-cellen ligt 82,3% binnen 1 m en 100% binnen 2 m van de modelhoogten. De gebouwdelen zijn vanuit vier richtingen gecontroleerd naast de rechtstreeks uit de kaart uitgelezen PDOK-reconstructie, met recente en historische foto’s en aanvullende orthofoto. [Controlekaart](http://localhost:3000/kaart/51.16529/5.83768/200/1x1/0)

## Bronnen

- [Straatbeeld oktober 2026](https://www.paulinewandelt.com/bezoek-aan-het-witte-stadje-thorn-lb-en-een-wandeling-langs-negen-kapelletjes/), [Urbanplan, foto 20](https://www.urbanplan.nl/series/thorn.htm) en [Kerkgebouwen in Limburg, gevels van 2006](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/nepomucenuskapel-thorn).
- [BAG-pand](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1641100001088646), [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001088646), [AHN5](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) en [orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De Bambu P1S-slicer verwerkt het model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 32 lagen zonder waarschuwingen. De volledige kapel met klokkentuit en achterkruis verschijnt in de webshop-preview en in de 3MF op 1:1000, zonder steun. [Controlekaart](http://127.0.0.1:3000/kaart/rd/186509.57/352969.15/1:380/1x1/0.35)
