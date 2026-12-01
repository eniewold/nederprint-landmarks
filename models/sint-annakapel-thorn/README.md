# Sint-Annakapel Thorn

De Sint-Annakapel staat op de hoek van het Sint-Annapad en de Boekenderweg. Stichting Kruisen en Kapellen in Limburg dateert de kapel waarschijnlijk in de zeventiende eeuw. BAG registreert 1675. De witte bakstenen kapel heeft een zuidelijk rondboogportaal en een driezijdige noordelijke koorsluiting.

## Bronnen en opbouw

- [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/annakapel-thorn) toont het rondboogportaal, de zwarte plint, het bitumendak en de gemetselde hoeken van het koor.
- [Stichting Kruisen en Kapellen in Limburg, april 2006](https://www.kruisenenkapellenlimburg.nl/files/3926/k%26k-nummer%2B30.pdf#page=1) beschrijft de datering en het beheer.
- [Gemeente Maasgouw](https://zoek.officielebekendmakingen.nl/gmb-2026-502651.html) bevestigt het adres Sint-Annapad 1a.
- [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001092478) leveren de footprint en de modelreferentie. De exacte webshopgeometrie is uit de PDOK-tegel gehaald.
- [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) levert het maaiveld rond +30,40 m NAP en dakmetingen tot +34,48 m NAP.

Het model vervangt uitsluitend `NL.IMBAG.Pand.1641100001092478`. De lokale X-as volgt de nok van de ingang naar het koor onder 84,95°. Het grondvlak dekt 99,999% van de BAG-contour van 10,52 m². De dakoverstek verklaart het grootste deel van de 1,18 m² buiten die contour. De gesloten kap bestaat uit afzonderlijke dakvlakken, één volume voor de witgeschilderde muren met de hoekbanden en een verdiept, zelfdragend portaal. De overstek loopt aan de binnenzijde schuin naar de muur. De enkele daknok is op +34,85 m NAP gelegd. Over 21 gedeelde AHN-meetpunten in het dakinterieur is de gemiddelde absolute afwijking 0,38 m, tegenover 0,54 m voor de exacte PDOK-reconstructie. Dezelfde vier kijkrichtingen zijn gerenderd voor PDOK en landmark en met foto’s van voorzijde, beide flanken en koor vergeleken.

## Schattingen

De nokhoogte, diepte van de rondboognis en maat van de dakrand volgen de combinatie van AHN en fotoverhoudingen. Het dunne metalen kruis, de letters in de boog, het voegwerk, het deurbeslag, het keienplateau en het losse beeldje zijn weggelaten op printschaal.

## Controle

- Eén gesloten bouwvolume van 342 driehoeken. Het 1:1000-model meet circa 3,83 × 3,45 × 4,89 mm. Beide STL’s blijven binnen 45°. V2 en V3 berekenen op beide schalen 0 mm³ steun.
- Bambu P1S-slicer, 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit. De 1:1000-STL is verwerkt in 24 lagen zonder waarschuwingen.
- De werkelijke webshop-preview en 3MF bevatten het volledige kapelmodel in een uitsnede van 100 × 100 mm op 1:1000, zonder steun. De 3D-kaart is gecontroleerd met gedetailleerde landmarks uit en aan. [Controlekaart](http://127.0.0.1:3000/kaart/rd/186749.82/353254.33/1:380/1x1/0.36)
