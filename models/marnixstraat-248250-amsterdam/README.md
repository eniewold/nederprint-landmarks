# Europarking (Amsterdam)

Marnixstraat 248–250, aan de Singelgracht. Voor de richting van de twee spiraalbanen is op de luchtfoto de rijbaan gevolgd. De hoogte van de rijbaan is vervolgens op beide cirkels apart gemeten.

## Bestanden

- `marnixstraat-248250-amsterdam.glb` met één gesloten node `building:Europarking met spiraalbanen`
- `marnixstraat-248250-amsterdam.json` met RD-plaatsing, vijf vervangen BAG-panden en bronlinks
- `marnixstraat-248250-amsterdam-1-1000.stl` in millimeters, met vlakke onderzijde

Genereer de bestanden met `node scripts/generate-marnixstraat-248250-amsterdam.mjs` vanuit de hoofdmap. De generator gebruikt de bestaande `efteling-kit.mjs` en werkt offline.

## Plaats en opbouw

De oorsprong op RD (120194,683, 487018,401) is de noordwesthoek van het rechthoekige parkeerdek. De X-as volgt de lange watergevel naar het zuidzuidoosten. De Y-as wijst de Marnixstraat in. Het nulpunt in hoogte ligt op de kade bij Waterkant, circa NAP +0,47 m. Drie PDOK-terreinpunten tussen beide spiraalbanen bepalen het peil op de kaart. Het gebouw loopt 1,32 m door onder dit peil om ook aan het water aan te sluiten.

Het hoofdgebouw is 70,98 bij 38,62 m. Het bovenste parkeervlak ligt op 21,87 m, de borstwering op 22,87 m en de liftopbouw op 28,22 m. Zes horizontale stroken tussen de betonbanden en een terugliggende plint volgen de gevels. De plaats van de kolommen volgt het stramien uit de BGT. De liftkern draagt drie vereenvoudigde installaties, waarvan de hoogste tot 30,34 m reikt.

De hartlijnen van de twee ronde schachten liggen 18,20 m uit elkaar. De ringen hebben een buitenstraal van 9,29 m en een open kern met straal 3,85 m. Het AHN-profiel bij een straal van 6,60 m stijgt links tegen de klok in en rechts met de klok mee, ongeveer 2,69 m per omloop. De generator voert voor elke baan een doorlopend radiaal profiel langs een schroeflijn. Twee rechte stukken sluiten de bovenste rijbanen aan op het dek.

De ingebouwde ruimte aan Marnixstraat 246 en de lage nevenruimten langs de kade zijn geïntegreerd met de garage. De drie BAG-panden 0363100012243632 t/m 0363100012243634 en de kleine inpandige ruimte 0363100012245310 hebben eigen PDOK-volumes die doorlopen tot de bovenste parkeervloer. Het model vervangt alle vier plus hoofdgebouw 0363100012185422.

## Schattingen en weggelaten onderdelen

- De ritmiek en diepte van de gevelopeningen zijn geschat uit de gemeentelijke panorama’s. De onderkant van de parkeerlagen is in de print gesloten. Schuine dagkanten en diepe nissen geven de open stroken en kolommen weer zonder vlakke overspanningen.
- De vrije ruimte onder de rijbanen is teruggebracht tot een smallere voet met verdieping onder de uitkraging. De twee verticale schachten blijven helemaal open. De lagere omlopen en de overgangen naar de parkeerlagen zijn aan de buitenkant aangegeven door het reliëf in de spiraalbanden.
- De liftopbouw en installaties volgen de hoofdvorm uit het AHN en de luchtfoto. Dunne hekwerken, antennes, armaturen, kozijnen en letters zijn kleiner dan 0,9 m of te kwetsbaar op schaal. Auto’s en terrasmeubilair zijn verplaatsbaar en daarom weggelaten. De naastgelegen bebouwing en de afzonderlijke tankstationluifel vallen buiten het gebouw.

## Controle

Vier schuine aanzichten van de GLB zijn vergeleken met de PDOK-gebouwtegels en de panoramabeelden. De dakprojectie overlapt 3.289,67 m² van de gezamenlijke contour van 3.296,66 m². De kleinere voet van 3.212,95 m² volgt uit de terugliggende plint onder de beide spiralen. De overlay op de BAG en de luchtfoto is gecontroleerd.

Het resultaat is één gesloten onderdeel met twee doorgaande schachten, genus 2 en manifold-status `NoError`. GLB en STL hebben elk 11.820 driehoeken, elke rand hoort bij twee vlakken. Er zijn geen driehoeken zonder oppervlakte en geen neerwaartse vlakken steiler dan 45° boven de bodem. De borstweringen zijn ten minste 1,00 m dik. Bambu Studio heeft het model van 80,9 × 58,7 × 31,7 mm op schaal 1 op 1.000 gesliced op 0,20 mm zonder steunen. Dit is een digitale controle.

## Bronnen

- [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand) en [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand) voor contouren, schachten en grondvlak
- [AHN](https://www.ahn.nl/) voor het radiale profiel, de dakhoogte en de liftopbouw
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities) en 3D-gebouwtegels voor controle van plaatsing en aansluiting
- [Panoramabeelden van de gemeente Amsterdam](https://api.data.amsterdam.nl/panorama/panoramas/) uit 2021, 2022 en 2024 voor de gevels en de plint. De catalogus bevat de afzonderlijke beeldlinks.
