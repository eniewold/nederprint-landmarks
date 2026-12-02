# Gereformeerde Kerk · Genderen

De Gereformeerde Kerk aan Hoofdstraat 78 is een wederopbouwkerk in de stijl van de Delftse School. De gemeente Altena dateert het huidige gebouw op 1950, na de verwoesting van de voorganger in de Tweede Wereldoorlog. De aangebouwde volumes volgen de uitbreidingen van 1973 en 1995. In de BAG wordt 1920 vermeld, een jaartal dat afwijkt van de gemeentelijke bouwhistorie. Het gehele complex staat onder BAG-pand `0738100000007787`. De omliggende zelfstandige panden blijven als kaartgebouwen zichtbaar.

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 134005 / 416550 |
| Oriëntatie | Lokale +X volgt het schip naar achteren, 117,53° vanaf RD-oost |
| Maaiveld | Zeven AHN-grondmonsters, 1,41–1,66 m NAP, mediaan 1,48 m NAP |
| Referentievlak en terreinaansluiting | 1,50 m NAP, terrein-offset −0,16 m |
| Hoofdnok | 14,56 m NAP |
| Transept | Nok tot 14,53 m NAP, twee knikken naar de zijgevels |
| Noordwestelijke aanbouw | Schilkap circa 9,15 m NAP |
| Lange aanbouw aan de straatkant | Schilkap circa 9,12 m NAP |
| Trapgevel | Modeltop 17,05 m NAP, afgeleid van LoD2.2 en foto's |
| Zijdelingse klokkenwand | Modeltop 11,69 m NAP, AHN-cellen tot circa 11,49 m NAP |

BAG en 3DBAG LoD2.2 geven contour en dakvlakken. Met het AHN-DSM op 0,5 m zijn de hoofdnok, de knikken van het afgeschilde transept, de kleine aansluitdaken en de plaats van de klokkenwand gecontroleerd. De hoofdvorm is opgebouwd uit afzonderlijke vlakbegrensde volumes. De trapgevel heeft vijf gemetselde velden. De klokkenwand is als afzonderlijk bouwdeel in de transeptwand opgenomen.

De proporties van de geveltrappen, lisenen, klok, galmgaten, ingang en ramen volgen foto's. De exacte vensterbreedtes en reliëfdiepten zijn geschat. De klokken en galmgaten zijn als gesloten reliëf vertaald naar de printschaal. De roeden, smalle dekstenen en metselvoegen zijn vereenvoudigd. De zonnepanelen volgen de luchtfoto in aaneengesloten stroken, waarbij de tussenruimtes tussen afzonderlijke panelen zijn weggelaten. De beeldenreeks toont de trapgevel, de aflopende dwarskap, het doorlopende straatdak en de getrapte achterzijde naast de bronreconstructie. Van de achterzijde geeft de PDOK-luchtfoto de dakgrenzen en volumes.

## Genereren en controleren

```sh
node scripts/generate-gereformeerde-kerk-genderen.mjs
```

De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de vijfdelige trapgevel, de zijdelingse klokkenwand en de overgang van de afgeschilde kruiskap naar de lage aanbouwen. [Controlekaart](http://localhost:3000/kaart/51.73727/5.08325/200/1x1/0)

Vier aanzichten zijn naast de PDOK-apptegels, schuine foto's van de trapgevel en de klokkenwand en een luchtfoto van de achtervleugels beoordeeld.

De [controlekaart](http://localhost:3000/kaart/51.73727/5.08325/200/1x1/0) toont de kerk op het juiste pand. De preview van 200 × 200 mm bevat het volledige model. De 3MF-export bevat één kerkvolume van 2036 driehoeken zonder steungroepen.

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0738100000007787](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000007787)
- Hoogtes en dakgrenzen. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Adres, datering, uitbreidingen en twee buitenfoto's. [Gemeente Altena, Kerkenpaspoort p. 25](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=25), [Gereformeerde Kerk Genderen](https://www.gereformeerdekerkgenderen.nl/contact/)
- Schuine foto van de trapgevel en de lage straatvleugel, 30 juli 2008. [Kees Wittenbols, foto 098](https://www.breda-en-omgeving.nl/fotos-genderen.htm)
