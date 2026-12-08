# Stadsgehoorzaal (Kampen)

De Stadsgehoorzaal opende in 1891 aan de Burgwal. Het middenrisaliet met fronton en rondbogen is vanaf de overkant van de Burgel zichtbaar. De voormalige school aan Nieuwe Markt 7 is in de jaren tachtig bij het theater getrokken. De gehoorzaal en school vormen samen rijksmonumentcomplex 512042, met nummers 512043 en 512044 voor de afzonderlijke monumenten. Het actuele BAG-pand `NL.IMBAG.Pand.0166100000013550` omvat beide bouwdelen en heeft één actief verblijfsobject met bijeenkomstfunctie. De gedeelde muur langs de zuidkant sluit aan op het afzonderlijk geregistreerde kloostercomplex bij de Broederkerk (`NL.IMBAG.Pand.0166100000013617`). Het model vervangt alleen het theaterpand.

## Meting en model

- Het nulpunt ligt op RD `190762, 508014`. De lokale x-as maakt 21,48° vanaf RD-oost vanuit het theater in de richting van de voormalige school. De BAG-projectie is 1.322,23 m². De 21 meetpunten langs de Burgwal en de Nieuwe Markt hebben in AHN4-DTM een mediaan van 2,25 m NAP. Het ontwerp gebruikt 2,22 m NAP en een vlakke printvoet van 0,6875 m onder het lokale nulpunt.
- De middenkap bij het fronton bereikt circa 17,9 m NAP. Het hoogste dakvlak van de voormalige school is in 3DBAG en AHN4 circa 18,1 m NAP. De hoogste modelvertex ligt op 18,12 m NAP. De geïsoleerde AHN-piek van 19,223 m NAP tussen dakinstallaties is buiten het doorlopende dakprofiel gehouden. Voor dit gebouw is AHN4 de dekkende hoogtebron.
- De generator maakt doorlopende bouwdelen met afzonderlijke dakvlakken. Het theater heeft een voorbouw met middelste topgevel, twee lagere traveeën, een schildkap boven de zaal en een plat toneelhuis. De oude school heeft een langgerekte schildkap met geknikt dakschild, dakkapellen aan de markt en ritme in de vensters. De onderste gevellijsten lopen naar de dragende gevel terug. De ronde venster- en deurbogen zijn nissen met oplopende bovenzijden.
- De 2026-restauratie van de toneeltoren uit 1974 omvatte constructief herstel en buitenisolatie. Foto’s van na de dakwerkzaamheden tonen de vlakke dakrand. De dakvoet van circa 13,4–13,5 m NAP is uit AHN4 en 3DBAG geschat. De exacte nieuwe dikte van de isolatie, de hoogte van enkele opstanden, de kleine dakkapellen en de diepte en plaats van vensternissen en gevellijsten zijn geschat. Losse installaties, pannen en siermetselwerk zijn op deze schaal weggelaten.

## Controle

Vier schuine renderaanzichten zijn naast de echte PDOK 3D Basisvoorziening en schuine bronfoto’s beoordeeld. De vergelijking toont de Burgwalgevel, het lange schooldak, de hulpvolumes en de platte toneeltoren. Het uitgevoerde binaire STL meet 48,45 × 33,24 × 16,58 mm op 1:1000. Het bevat 1.958 driehoeken, een verbonden schil, 2.937 randen die telkens door twee driehoeken worden gedeeld en Eulergetal 2. De Float32-vertexcontrole leverde nul collineaire driehoeken en nul neerwaartse vlakken met meer dan 45° overhang ten opzichte van de printverticaal boven de voet op.

- [Kaartcontrole](http://localhost:3000/kaart/52.55843/5.91430/200/1x1/0)
- [Rijksmonumentcomplex en adressen](https://monumentenregister.cultureelerfgoed.nl/complexen/512042)
- [BAG-pand en actieve bijeenkomstfunctie](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0b2fcf38-09ba-5ad1-bcc4-833031248f40)
- [3DBAG en gebruikte AHN-meting](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000013550)
- [Foto’s van historische gevels op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Stadsgehoorzaal,_Kampen)
- [Foto’s van de Nieuwe Markt en theaterdaken in 2026](https://kampen-live.nl/2026/06/30/nieuwe-markt-in-kampen-grotendeels-gereed-plein-blijft-deels-afgesloten-tot-oktober/)
- [Restauratie toneeltoren met beeld van het platte dak](https://www.brugnieuws.nl/nieuws/algemeen/371771/restauratie-toneeltoren-stadsgehoorzaal-gereed)
- [Theaterindeling en verbouwingsgeschiedenis](https://pbta.nl/projecten/stadsgehoorzaal-kampen/)

Herbouwen met `node scripts/generate-stadsgehoorzaal-kampen.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
