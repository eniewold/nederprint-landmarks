# Gereformeerde Kerk · Klundert

De Gereformeerde Kerk aan Von Kropffplein 1 gaat terug op 1889. De huidige zaalkerk, met hoge, rechthoekige vensters en een open klokkenstoel op het schilddak, kreeg haar vorm bij de ingrijpende verbouwing van 1955–1956 na oorlogs- en waterschade. Het model omvat BAG-pand `1709100000020290`, inclusief de tegen de kerk aangebouwde vleugels. De omliggende zelfstandige panden blijven als kaartgebouwen zichtbaar.

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 95790 / 408750 |
| Oriëntatie | Lokale +X wijst naar de voorgevel, 66,48° met de klok mee vanaf RD-oost |
| Buitenwerks | Circa 34 × 33 m |
| Maaiveld rond de kerk | Geldige AHN-grondmonsters circa 0,06–0,44 m NAP |
| Referentievlak en terrein-offset | 0,26 m NAP en −0,20 m terrein-offset |
| Hoofdnok | 14,91 m NAP |
| Dakruiter | Hoogste AHN-cel 19,57 m NAP, modeltop inclusief het kapje 19,64 m NAP |
| Aanbouwdaken | Circa 11,57 m NAP voor de korte hoge vleugel, 9,00 m NAP voor het aansluitende schilddak, 4,78 m NAP voor het achterdeel |

BAG en 3DBAG LoD2.2 geven contour en dakvlakken. Het AHN-DSM op 0,5 m bevestigt de schildkap, zijvleugels, lage achterbouw en het dak van de klokkenstoel. Op de recente luchtfoto zijn de trapsgewijs lager liggende aanbouwen herkenbaar. De langgerekte zaal, overdekte zijvleugels en kleine achtertoegang zijn opgebouwd uit afzonderlijke vlakbegrensde volumes.

Het fotoreliëf omvat de vier verticale venstertraveeën van de voorgevel, de hoge zijvensters, de pilasters, de ingangspartij en de achtkantige klokkenstoel. De vensterposities, reliëfdiepten, deurmaten en de precieze vlakken van het kapje zijn geschat. De open klokkenstoel krijgt vier blinde uitsparingen voor een robuuste print op 1:1000. De fijne kruisschoren, het hekwerk, de windvaan en glasroeden zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-gereformeerde-kerk-klundert.mjs
```

De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de klokkenstoel op de nok, de hoge rechthoekige vensters van de voorgevel en de aansluiting tussen de drie lagere aanbouwdaken. [Controlekaart](http://localhost:3000/kaart/51.66444/4.53137/200/1x1/0)

## Bronnen

- BAG-contour en dakvlakken. [3DBAG 1709100000020290](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000020290)
- Gemeten hoogtes en actuele dakdetails. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Datering, bouwhistorie en huidige identiteit. [Monumenten Inventarisatie Project Klundert, p. 14](https://020apps.nl/mip/beschrijvingen/Klundert.pdf#page=14), [Kerkbestuur](https://gkklundert.nl/wp-content/uploads/2026/01/ANBI-transparantie-gegevens-Diaconie.pdf)
- Drie referentiefoto's van voor-, zij- en achtergevel. [Kees Wittenbols, Klundert deel 1](https://www.breda-en-omgeving.nl/fotos-klundert-deel-1.htm)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.66444/4.53137/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1014 driehoeken zonder steungroepen. Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto.
