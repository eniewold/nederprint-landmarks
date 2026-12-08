# Schouwburg De Lawei (Drachten)

De Lawei opende op 20 mei 1960. De huidige Grote Zaal en de grote foyer kwamen voort uit de uitbreiding van Abe Bonnema in het midden van de jaren tachtig. TenBrasWestinga vernieuwde de schouwburg en voegde een vlakkevloerzaal, filmzaal, studio’s en het kunstencentrum De Meldij toe. De schouwburg heropende in mei 2015. De renovatie van de grote foyer in 2022 behield het gebouwvolume en vernieuwde onder meer het glas, de kozijnen, de dakbedekking en de lichtstraat. [Geschiedenis van De Lawei](https://www.lawei.nl/geschiedenis-b51d), [plattegronden en foto’s van TenBrasWestinga](https://tenbraswestinga.nl/project/lawei/), [foyerrenovatie van 2022](https://www.bgdd.nl/projecten/verbouw-grote-foyer-de-lawei-drachten/).

- `de-lawei-drachten.glb` gebruikt meters en Y omhoog. De ene verbonden gebouwknoop heet `building:theater`.
- `de-lawei-drachten.json` plaatst het model op RD (202550, 568666). De lokale x-as wijst onder 0,98° van de RD-oostas richting de hoofdentree aan het Laweiplein. De voorbouw, zalen en De Meldij liggen in BAG-pand `NL.IMBAG.Pand.0090100000612461`, met actieve verblijfsobjecten aan Laweiplein 1 en Reidingweg 1. De dichtstbijzijnde separate BAG-omtrek ligt op 9,62 m. [BAG-registratie](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/6dddbf9b-f7e1-52fc-b3cf-8965f3a8ecd7).
- `de-lawei-drachten-1-1000.stl` is de steunvrije printvariant op schaal 1:1000, 103,68 × 88,87 × 27,83 mm groot. Opnieuw genereren kan met `node scripts/generate-de-lawei-drachten.mjs`.

## Meting en bouwdelen

De BAG-omtrek beslaat circa 7.367,02 m². Binnen de 0,20 m ingesprongen BAG-grens leveren AHN4 en AHN5 elk 29.128 van 29.128 geldige rastercellen op 0,5 m. Het referentiemaaiveld ligt op +1,46 m NAP. Bij de hoofdentree ligt het plein rond +1,96 m NAP. Het dak van de Grote Zaal reikt tot +18,42 m NAP en dat van de toneeltoren tot +25,90 m NAP. Op dit dak ligt een kleine puntgroep tot +28,66 m in AHN4 en +30,98 m NAP in AHN5. Het kortere, robuuste dakonderdeel in het model bereikt +28,41 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0090100000612461), [AHN](https://www.ahn.nl/ahn-viewer).

Aan het Laweiplein loopt de glazen foyer in twee gebogen stroken om de oplopende kap van de Middenzaal. Aan de andere kant golft de gevel rond de entree van De Meldij. De ateliers, de lagere dienstvleugels, de filmzaal en de vlakkevloerzaal sluiten aan op de Grote Zaal en toneeltoren. Op de grote foyer is de lichtstraat als een reeks lage dakstroken weergegeven. [Vernieuwbouw en achterliggende zaalindeling](https://www.architectuur.nl/project/transformatie-schouwburg-de-lawei/), [hoekaanzichten bij Friso Bouwgroep](https://frisobouwgroep.nl/projecten/afbouw-schouwburg-de-lawei-drachten).

De nisdiepten, ondersteunde luifels, de verdeling van de lichtstraat en de vorm van de kleine dakinstallaties zijn geschat. Fijn gevelwerk, afzonderlijke zonnepanelen, de hoogste dunne dakuitsteeksels en de losse kunstfiguren zijn vereenvoudigd of weggelaten. De binaire STL telt 3.938 driehoeken en 5.907 randen, elk met twee aangrenzende driehoeken. De controle vond één gesloten volume van 93,66 cm³, zonder driehoeken met nuloppervlak of vrijhangende ondersneden. De vier aanzichten zijn gecontroleerd tegen de PDOK-gebouwreconstructie en schuine bronfoto’s.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 145 × 145 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
