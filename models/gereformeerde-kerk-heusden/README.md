# Gereformeerde kerk · Heusden

De voormalige gereformeerde kerk aan Gasthuisstraat 3 in de vesting Heusden is een gemeentelijk monument. De herkenbare, gepleisterde lijstgevel dateert uit 1865. De gemeente heeft herbestemming tot woonhuis vergund en BAG-pand `0797100000000529` heeft inmiddels een woonfunctie. De maquette volgt de huidige buitenvorm met de historische lijstgevel, de zaalkap en de lage achterbouw. De aaneengebouwde panden in het straatprofiel behouden hun eigen BAG-volume.

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 137881 / 416187 |
| Oriëntatie | Lokale +X wijst naar de Gasthuisstraat, 54,16° vanaf RD-oost |
| Maaiveld rond het pand | Zeven geldige AHN-grondmonsters, circa 2,63–3,01 m NAP |
| Referentievlak en terrein-offset | 2,70 m NAP en −0,16 m terrein-offset |
| Nok van de zaalkap | Circa 13,06 m NAP |
| Gevellijst | Gemodelleerd tot 11,18 m NAP |
| Lage achterbouw | Circa 5,96 m NAP |

BAG en LoD2.2 geven de contouren van de hoofdzaal en achterbouw. De vier gemeten schildvlakken zijn tegen het AHN-DSM gecontroleerd. De actuele luchtfoto laat vier dakramen op de zaalkap en aaneengesloten PV-rijen op de achterbouw zien. Deze zijn als ondiep dakreliëf uitgevoerd.

De ingezwenkte schouders en kroonlijst, de deur met rondboogbovenlicht en de rondboogvensters in de voorgevel en de zijgevel volgen schuine foto's van de historische gevel. De vensterbreedtes, precieze reliëfdiepten en de hoogte van de gevellijst zijn geschat uit de foto's en de beschikbare AHN-punten. De vensterroeden, jaartalsteen, losse deurlijst, deuruitrusting en de kleine ontluchting op het dak zijn op deze schaal weggelaten. De hoogte van de PV-panelen is schematisch weergegeven. De achterbouw is vanaf de openbare straat nauwelijks zichtbaar. De luchtfoto en het AHN geven daar de controle op vorm en hoogte.

## Genereren en controleren

```sh
node scripts/generate-gereformeerde-kerk-heusden.mjs
```

De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de ingezwenkte lijstgevel aan de Gasthuisstraat en de overgang van de zaalkap naar de lage achterbouw met zonnepanelen. [Controlekaart](http://localhost:3000/kaart/51.73415/5.13937/200/1x1/0)

## Bronnen

- BAG-contour, volumes en dakvlakken. [3DBAG 0797100000000529](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000529)
- Hoogtes en actuele dakdetails. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Bouwhistorie en woonbestemming. [Monumenten Inventarisatie Project Heusden, p. 20](https://020apps.nl/mip/beschrijvingen/Heusden.pdf#page=20), [Gemeenteblad 2024, 12816](https://zoek.officielebekendmakingen.nl/gmb-2024-12816)
- Referentiefoto's. [Kees Wittenbols, Heusden vesting, deel 6](https://breda-en-omgeving.nl/fotos-heusden-vesting-6.htm), [Wikimedia Commons, Gasthuisstraat 3](https://commons.wikimedia.org/wiki/File:Heusden_-_Gasthuisstraat_3_Gereformeerde_kerk.jpg), [Ad Hartjes, voor- en zijgevel](https://heusden.nieuws.nl/nieuws/monumenten-in-heusden-het-kerkgebouw-van-de-gereformeerde-gemeente-heusden)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.73415/5.13937/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 714 driehoeken zonder steungroepen.
