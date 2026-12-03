# Grote Kerk, Oostzaan

De Grote Kerk aan Kerkbuurt 12 is een kruiskerk uit 1760 en rijksmonument 31739. Het model omvat het schip, de twee dwarsschiparmen, het oostelijke koor, de oude zuidoostelijke aanbouw, de westgevel met pilasters en noktoren en het gebogen Bartel Jacobsz Centrum aan de noordzijde. Dat centrum en de verbindingsdelen zitten in hetzelfde BAG-pand als de kerk.

## Plaatsing en maatvoering

- RD-oorsprong (120225, 494917,75). De lokale X-as loopt naar het koor onder 21,98° tegen de klok in ten opzichte van RD-oost.
- Het model vervangt BAG-pand `0431100000001930`. De grondvorm en de overgangen van de volumes volgen de BAG en de luchtfoto.
- De gemodelleerde kapvlakken volgen de AHN-profielen en 3DBAG LoD2.2. De nokken van schip, koor en dwarsschip liggen op circa NAP +17,4 tot +17,8 m. Het ronde dak ligt op circa NAP +4,81 m. Het AHN meet op de westtoren maximaal NAP +31,69 m. De modelspits loopt door tot NAP +31,78 m.
- De hoogtereferentie ligt op NAP +0,65 m bij het hogere terrein aan de oostzijde. Het AHN geeft bij het westelijke plein circa NAP +0,12 m. De voet van het model reikt 0,92 m onder het lokale nulpunt voor aansluiting op beide zijden van de terp.

## Beeldcontrole en schattingen

De vier schuine aanzichten van het model zijn vergeleken met de PDOK-reconstructie, de luchtfoto en gevelbeelden. In het noorden zijn het gebogen front van het centrum, de vensterreeks en de aansluiting op de noordarm zichtbaar. Aan de zuid- en oostzijde volgen de daken de dwarskap, het schild boven het koor en de lagere bijbouw. De westfoto toont de pilasters, de centrale reeks bogen en de rococo-aanzetten van het gevelprofiel. De PDOK-reconstructie toont een vereenvoudigde torenbasis. De klokgeleding, galmnissen en spits zijn uitgewerkt aan de hand van het AHN en de foto's.

De spitshoogte, de torengeledingen boven het schip, de aanzetstukken en pilasters van de westgevel, de dakkapellen, de lijnen van de lagere verbindingsdaken en de maten van vensters, uurwerken en galmnissen zijn geschat. Fijn rococoreliëf, balustrades, wijzers, raamroeden en metalen windvanen zijn weggelaten.

De STL op 1:1000 meet 40,8 × 31,9 × 32,1 mm. Het is één gesloten lichaam met 2.380 driehoeken. De geometrische controle rapporteert geen te steile neerwaartse vlakken buiten de vlakke voet.

## Bronnen

- [Rijksmonument 31739](https://monumentenregister.cultureelerfgoed.nl/monumenten/31739)
- [Protestantse Gemeente Oostzaan, gebouwgeschiedenis](https://www.grotekerkoostzaan.nl/open_monumentendag_2026/)
- [Protestantse Gemeente Oostzaan, gebogen noordelijke aanbouw](https://www.grotekerkoostzaan.nl/kinderkerk)
- [Gevel- en torenfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Oostzaan))
- [Radio 9 Oostzaan, westgevel](https://www.radio9oostzaan.nl/)
- [BAG- en dakvlakken via 3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0431100000001930)
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Genereren

```sh
node scripts/generate-grote-kerk-oostzaan.mjs
```

## Kaart en export

De preview van 200 × 200 mm op 1:1000 bevat het hele model. De 3MF-standaardexport bevat nul steungroepen.
