# Stadsschouwburg Haarlem

Theater aan het Wilsonsplein 23. Het voorhuis en de zaal van J.A.G. van der Steur dateren uit de oorspronkelijke bouw. De schouwburg opende op 30 september 1918 en het BAG-bouwjaar is 1917. Bij de renovatie door Erick van Egeraat werd het achterhuis vervangen door het huidige toneelhuis met een getrapte buitenvorm. De schouwburg heropende op 26 september 2008. De omschrijving van rijksmonument 513430 dateert van vóór die renovatie en beschrijft ook de oorspronkelijke toneeltoren. Het model volgt het huidige gebouw, met de behouden voorbouw en zaal en het toneelhuis uit 2008. [Rijksmonument 513430](https://monumentenregister.cultureelerfgoed.nl/monumenten/513430), [geschiedenis van het theater](https://stadsschouwburghaarlem.nl/geschiedenis), [ABC Architectuurcentrum Haarlem](https://www.architectuurhaarlem.nl/stadsschouwburg-haarlem).

- `stadsschouwburg-haarlem.glb` gebruikt meters en Y omhoog. De ene verbonden gebouwknoop heet `building:theater`.
- `stadsschouwburg-haarlem.json` plaatst het model op RD (103131, 488062). De lokale x-as wijst onder −18,82° van de RD-oostas richting Wilsonsplein. Het model vervangt uitsluitend BAG-pand `NL.IMBAG.Pand.0392100000077953`. De historische zaal en de uitbreiding delen dit pand-ID. De omliggende panden vallen buiten het theatermodel. [BAG-registratie](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/8f6b5943-07b4-5b21-92ea-071493b7a156).
- `stadsschouwburg-haarlem-1-1000.stl` is de steunvrije printvariant op schaal 1:1000, 68,27 × 36,85 × 28,68 mm groot. Opnieuw genereren kan met `node scripts/generate-stadsschouwburg-haarlem.mjs`.

## Meting en bouwdelen

De BAG-omtrek beslaat circa 1.940,35 m². Binnen de 0,20 m ingesprongen grens leveren AHN4 en AHN5 elk 7.586 van 7.586 geldige rastercellen op 0,5 m. Het referentiemaaiveld ligt op +0,62 m NAP. De grond voor de verlaagde entree ligt rond −0,37 m NAP. De zadelkap van de zaal reikt tot +20,33 m NAP, de twee koepels tot +19,92 m NAP en de voorste topgevel met de brede schoorsteenbekroning tot +21,93 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000077953), [AHN](https://www.ahn.nl/ahn-viewer), [langsdoorsnede van de schouwburg](https://media.ssphaarlem.nl/01966cdd-110b-7a21-ac7a-465fa749a0d0/plattegrond-stadsschouwburg-langsdoorsnede.pdf).

Het hoge vlak van het moderne toneelhuis ligt rond +25,83 m NAP. De zuidelijke dakopbouw bereikt +28,19 m NAP in het model, tegenover +28,28 m NAP in AHN4. Een smalle baan AHN5-punten met uitschieters tot +32,86 m NAP is in AHN4, de recente luchtfoto en de bouwdoorsnede niet bevestigd als blijvend bouwdeel en is buiten de dakvorm gehouden. [Foto’s van voor- en achterhuis](https://stadsschouwburghaarlem.nl/over-ons), [Architectuurgids](https://www.architectuur.org/bouwwerk/209/Stadsschouwburg.html).

Het voorhuis heeft de twee koepeltorens met kleine flankerende kapjes, de drie getoogde oude deuren, hoge foyernissen en de lagere glazen entree. De zaal heeft lagere zijdaken en aparte trappenhuizen. De vlakke dakdelen van het vernieuwde achterhuis volgen de gemeten hoogteverschillen. Het effect van de verticale glas- en keramiekbanen is op enkele plaatsen weergegeven met ondiepe sleuven. De nisdiepten, kleine koepelkapjes, luifelafschuiningen en het ritme van de achterste sleuven zijn op basis van foto's geschat. Fijn metselwerk, raamroeden en ornamenten zijn vereenvoudigd of weggelaten.

De binaire STL telt 3.966 driehoeken en 5.949 randen, elk met twee aangrenzende driehoeken. De controle vond één gesloten volume van 36,93 cm³, zonder driehoeken met nuloppervlak of vrijhangende ondersneden. De vier aanzichten zijn gecontroleerd tegen de PDOK-gebouwreconstructie en schuine bronfoto’s.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 110 × 110 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
