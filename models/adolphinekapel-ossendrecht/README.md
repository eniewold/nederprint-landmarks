# Adolphinekapel (Ossendrecht)

De kapel aan Adolphineplein 2 is gewijd aan zuster Marie-Adolphine, geboren als Kaatje Dierkx. De stichting kocht in 1951 haar geboortehuis en richtte er een kapel in. Het huidige gebouw kwam na afbraak en herbouw tot stand en werd op 29 mei 1983 opnieuw ingezegend. De oorspronkelijke bedstede bleef bewaard. De bouwjaaraanduiding 1883 in BAG gaat vooraf aan de huidige aanleg.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kapel`.
- De catalogus plaatst het model op RD (81389, 379015). De lokale X-as loopt langs de hoofdnok naar het oosten, 23,49° tegen de klok in vanaf RD-oost.
- De binaire STL meet 13,51 × 7,44 × 9,03 mm op schaal 1:1000.

De kapel vervangt BAG-pand `0873100000418906`. Het aangrenzende Café De Snor heeft een eigen BAG-contour. De acht grondmonsters liggen langs en rondom de kapel op NAP +9,90 tot +10,02 m. Het model heeft een lokale referentie van NAP +9,90 m, een vlakke voet 0,35 m daaronder en een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-adolphinekapel-ossendrecht.mjs`.

## Bouwvorm en maten

De asymmetrische dakvorm bestaat uit een langskap, oostelijk schild en zijwaartse dwarskap aan het plein. Op de dwarse topgevel staat een gemetselde klokkenstoel boven een beeldnis en twee vensters. De kortere westgevel heeft een deur en vensters.

De LoD2.2-voetafdruk beslaat 95,55 m² en de hoofdnok ligt rond NAP +17,10 m. AHN meet circa +18,58 m bij de klokkenstoel. De vorm, dikte en uitsparingen van de klokkenstoel en de venster- en deurmaten zijn deels uit referentiefoto's geschat. De klokkenopening is voor steunvrij printen weergegeven met twee ondiepe blinde nissen en de gemetselde plaat is verdikt. Het klokje, gevelschrift, metselwerk en fijne kruisjes zijn op deze schaal weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 328 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Gemeente Woensdrecht](https://www.woensdrecht.nl/kapel-heilige-zuster-marie-adolphine-ossendrecht), [Stichting Zuster Marie-Adolphine](https://zustermarieadolphine.nl/kapel?page=kapel) en [Heemkundekring Het Zuidkwartier](https://www.hkk-zuidkwartier.nl/files_static/tijding/2018-2.pdf#page=15) voor identiteit, herbouw en gevelbeelden.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000418906), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0) voor contour, oriëntatie en hoogten.
- [Processiefoto voor de westgevel](https://www.bndestem.nl/woensdrecht/processie-marie-adolphine-trok-weer-door-ossendrecht-het-geeft-me-houvast-en-troost~a2cbe857/) voor de deur en vensters.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.39548/4.32949/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 328 driehoeken zonder steungroepen.
