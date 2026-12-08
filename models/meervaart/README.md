# Meervaart (Amsterdam)

Dit model toont het huidige theater- en congrescomplex aan Meer en Vaart 300 in Amsterdam-Osdorp. Het gebouw van Paul van der Wal opende in 1977 en is in 1999 verbouwd door Zaanen Spanjers CS Architecten. Het theater heeft een Rode en een Blauwe Zaal. De verbonden bibliotheek- en muziekschoolvleugels liggen in hetzelfde gebouw en zijn als bouwvolumes opgenomen. De Nieuwe Meervaart is een afzonderlijk nieuwbouwproject aan de zuidwestoever van de Sloterplas. [Theater Meervaart](https://meervaart.nl/contact), [bouwgeschiedenis](https://architectenweb.nl/nieuws/artikel.aspx?id=47708), [nieuwbouw en toekomstige functies](https://meervaart.nl/nieuwbouw)

## Plaatsing en maatvoering

- RD-oorsprong `[115487, 485813]`. De lokale x-as volgt de korte gevelrichting, 17,80° tegen de klok in ten opzichte van RD-oost. Het landmark vervangt pand `0363100012085435`. Van de modelvoet van 4724,60 m² valt 4723,84 m² samen met de BAG-voet van 4724,17 m². [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012085435)
- De gemodelleerde schuine dakvlakken volgen AHN en 3D BAG. Het aflopende volume van de grote zaal ligt tussen circa 9,6 en 14,5 m NAP. De hoogste gemeten dakcel ter plaatse van het toneelhuis ligt op 22,647 m NAP. De hoge entreefoyer loopt van circa 12,62 tot 14,82 m NAP. Representatief maaiveld langs de gevels is circa −0,75 m NAP. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De positie en maat van laadpoorten, glaspartijen, verhoogde dakrand, daklichten en zonnepaneelvelden zijn afgeleid uit gevelbeelden, luchtfoto’s en de technische documentatie. De kozijnen en laadpoorten zijn leesbaar als ondiep reliëf met oplopende bovenvlakken. De afzonderlijke zonnepanelen, naadlijnen van de gevelbekleding en letters zijn vanwege de schaal vereenvoudigd of weggelaten. [Technische documentatie](https://media-meervaart.qdentity.io/0196f801-8261-77c4-a607-f2531386f2d5/mv-a-technical-specs-2024.pdf), [theatergevel en laadzijde](https://www.iamsterdam.com/en/whats-on/calendar/theatre-and-stage/stage/meervaart-theatre), [hoofdingang en bibliotheek](https://www.rodi.nl/amsterdam-nieuw-west/nieuws/355268/meervaart-studio-zamelt-geld-in-voor-een-nieuwe-dj-set-en-sta)

## Controle

Vier aanzichten van het model zijn vergeleken met de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. Aan de noordoostkant is de hoge metalen entreefoyer met de grote terugliggende raampartij zichtbaar. Aan de zuidoostkant staan de laadpoorten, het aflopende zaalvolume en het hoge toneelhuis. Het zuidwestelijke aanzicht toont de lagere achterbouw en de daklichten op het toneelhuis. Aan de noordwestkant komen de gebogen plint, de entreefoyer en de zonnepaneelvelden in beeld. De echte PDOK-reconstructie bereikt 23,34 m boven haar eigen grondvlak.

Het binaire STL-bestand op schaal 1:1000 meet 55,34 × 97,40 × 24,17 mm langs de lokale assen, inclusief een ingegraven voet van 0,85 mm. De 1810 driehoeken vormen één gesloten volume. Elke rand hoort bij twee vlakken. Het bestand heeft geen exact collineaire driehoeken of vlakken buiten de steunlimiet van 45°.

[Controlekaart](http://localhost:3000/kaart/52.35905/4.80735/200/1x1/0)

Opnieuw genereren met `node scripts/generate-meervaart.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 120 × 120 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
