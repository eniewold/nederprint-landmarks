# Gebouw Lewenstein (Amsterdam)

Winkelpand van Harry Elte uit 1912–1913 aan Dam 17–21, met gevels aan
de Hermietenstraat, de Nes en de steeg achter het Beurspoortje.

De twee BAG-panden `NL.IMBAG.Pand.0363100012179174` en
`NL.IMBAG.Pand.0363100012179181` vormen samen met het aangrenzende
winkelgedeelte van BAG-pand `NL.IMBAG.Pand.0363100012165129` één
bouwkundig geheel. Dit model vervangt de eerste twee BAG-panden
en neemt het winkelgedeelte uit het Industria-model over.
Het Industria-landmark blijft het oorspronkelijke BAG-pand onderdrukken
en bevat de boog, de pijlers en de bebouwing boven het Beurspoortje.

## Bestanden en plaatsing

- `lewenstein-amsterdam.glb` bevat één gesloten gebouwonderdeel
  in meters met Y omhoog.
- `lewenstein-amsterdam.json` gebruikt dezelfde RD-oorsprong
  `[121389.222, 487292.166]`, richting en vier terreinmonsterpunten
  als Industria. +X loopt langs de Dam naar het Rokin. Daarmee houden
  de twee panden hetzelfde peil aan de gedeelde muur. De grens langs
  de linker poortpijler ligt op lokale x = 7,62 m.
- `lewenstein-amsterdam-1-1000.stl` is de losse print in
  millimeters, circa 24,4 × 23,1 × 25,1 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-lewenstein-amsterdam.mjs`.

## Geometrie en controle

De BAG- en BGT-contouren, de luchtfoto en het AHN-DSM geven de buitenmaten,
de schuine dakschilden en de verdiepte lichtkap. De drie winkelbogen,
erkers, puntgevels en de grote zijvensters volgen foto's. De damgevel
neemt rechts de maatvoering van het eerdere model als uitgangspunt.
De smalle vensterroeden, balustrades, luifels en winkelbelettering zijn
op schaal 1:1000 vereenvoudigd of weggelaten. De ramen aan de Nes en aan
de steeg zijn schematisch uitgewerkt.

Het model vormt één gesloten manifold met 4.636 driehoeken. Het voldoet
aan de printgrens van 45 graden voor vrijliggende neerwaartse vlakken.
De GLB's zijn samen vanuit vier hoeken naast de PDOK-panden bekeken. De
plaatsingstest controleert alle drie BAG-nummers, de aansluiting zonder
volume-overlap en de vrije doorgang. Preview en 3MF op 1:1000 zijn
gegenereerd met echt PDOK-terrein, met de landmarkoptie aan en uit.

## Referenties

- [Amsterdam Monumentenstad, Lewenstein](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7041)
- [Amsterdam op de kaart, Dam 17–21](https://amsterdamopdekaart.nl/1850-1940/Dam/17-21)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
