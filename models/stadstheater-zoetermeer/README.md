# Stadstheater Zoetermeer

Het Stadstheater aan Theaterplein 10 is ontworpen door Hans van Beek van atelier PRO en op 3 april 1992 geopend. De golvende glazen foyer en de gebogen kroon van de Grote Zaal markeren de overgang tussen de benedenstad en de verhoogde pleinen van het Stadshart. Het theater heropende in 2017 na een verbouwing, met een theatercafé aan het Cadenzaplein. In de zomer van 2026 zijn de trekkenwand, vloeren, foyer, garderobe en balie vernieuwd. Het model volgt de bestaande buitenvorm.

## Afbakening en plaatsing

Het actieve BAG-pand `NL.IMBAG.Pand.0637100000137147` heeft bouwjaar 1990. De contour bevat het Stadstheater en de kantoren aan de Duitslandlaan, de aansluitingen naar expeditie en parkeren en de latere bioscoop aan Oostwaarts 70. Kinepolis opende daar in 1998 als Movie Palace. Het theater en de bioscoop zijn als afzonderlijke bouwdelen gemodelleerd om het bovengrondse bioscoopvolume bij het vervangen van deze ene BAG-registratie te behouden. Het catalogusmodel `stadshart-zoetermeer` bevat City Tower en Noordwaarts met eigen BAG-registraties. De dichtstbijzijnde bestaande geometrie ligt 39,6 m buiten de RD-omgrenzing van dit model.

- RD-oorsprong `93779, 453064`. De lokale x-as staat 21,62° tegen de klok in ten opzichte van RD-oost en loopt van het theater naar de bioscoop. Het GLB gebruikt meters.
- Modelmaaiveld 3,70 m onder NAP, gebaseerd op AHN-terreinpunten langs de lage zijde. De onderzijde loopt 1,05 m door onder het modelmaaiveld. De hogere entree en de route langs het Cadenzaplein liggen meerdere meters boven het lage straatniveau.
- De BAG-voetafdruk beslaat 5.627,37 m². De modelvoet overlapt 5.624,64 m² daarvan, oftewel 99,95%. Samen beslaan de verschillen tussen de twee contouren 6,49 m².
- De glazen foyer komt plaatselijk uit op ongeveer 7,92 m NAP, de gebogen theaterkap op 12,85 m NAP en de toneeltoren van het theater op 17,80 m NAP. De hoogste installatie van het gecombineerde model ligt op de bioscoop op 25,71 m NAP, 29,41 m boven het modelmaaiveld. Het hoogste nabijgelegen AHN-dakpunt ligt op 25,88 m NAP. De PDOK-reconstructie bevat dezelfde BAG-registratie en komt bij normalisatie op haar eigen grondvlak uit op 27,89 m.

## Vergelijking en schaal

De PDOK 3D Basisvoorziening en het model zijn vanuit het noordoosten, zuidoosten, zuidwesten en noordwesten naast bronfoto’s en de luchtfoto bekeken. Uit het noordoosten en zuidoosten is het afgeronde bioscoopvolume zichtbaar met de eigen hogere dakrand. Vanaf het zuidwesten liggen de golvende glazen foyer, de afgeronde kroon en de twee entreeniveaus duidelijk voor de toneeltoren. Het noordwestelijke aanzicht toont het aangebouwde kantoor langs de Duitslandlaan.

De ronding en het reliëf in de glaspuien, de ronde ramen boven de foyer, de vorm van de entreeluifel, de traveeën van het kantoor en de kleine dakinstallaties zijn vereenvoudigd of aan foto’s geschat. De luifel heeft een schuine onderzijde voor steunvrij printen. Los straatmeubilair, fijne glasroeden, het gevelscherm van Jeffrey Shaw en de afzonderlijke gevelkleuren zijn buiten de geometrie gelaten.

De binaire 1:1000-STL meet 114,04 × 53,14 × 30,46 mm. Het is één gesloten printdeel met 3.332 driehoeken, nul driehoeken zonder oppervlakte, nul randen met een afwijkend aantal aanliggende vlakken en nul neerwaartse vlakken die volgens de 45°-controle steun vereisen.

- Genereren met `node scripts/generate-stadstheater-zoetermeer.mjs`.
- [Controlekaart met het hele BAG-pand binnen 150 m](http://localhost:3000/kaart/52.0624856/4.4944443/150/1x1/0)

## Bronnen

- [atelier PRO, Theater Zoetermeer](https://www.atelierpro.nl/en/projecten/theater-zoetermeer), [Stadstheater, geschiedenis](https://stadstheater.nl/over-ons/geschiedenis/) en [ArchitectuurPunt Zoetermeer, gevelbeelden en plattegrond](https://www.architectuurpuntzoetermeer.nl/gebouw-van-de-maand-stadstheater-zoetermeer/)
- [Kinepolis, gebouw en openingsjaar](https://business.kinepolis.nl/kinepolis-zoetermeer) en [Zoetermeer Actief, werkzaamheden zomer 2026](https://www.zoetermeeractief.nl/nieuwshome/actueel/30952-verbouwing-stadstheater-krijgt-een-frisse-vlotte-update)
- [3DBAG, actief gedeeld pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0637100000137147) en [PDOK, Actueel Hoogtebestand Nederland](https://www.pdok.nl/ogc-webservices/-/article/actueel-hoogtebestand-nederland-ahn)

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 150 × 150 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
