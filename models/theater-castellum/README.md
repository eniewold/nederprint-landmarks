# Theater Castellum (Alphen aan den Rijn)

## Gebouw en bronnen

Theater Castellum staat aan de Oude Rijn en werd in 2005 geopend. Dirk Jan Postel van Kraaijvanger Urbis ontwierp het theater en de bioscoop. Het actieve BAG-pand `0484100000013158` van 2.408,26 m² omvat Rijnplein 1 (theater en bioscoop) en Julianastraat 92. Het gemengde buurpand `0484100000013159` deelt aan de noordkant een grens met het theater en heeft een eigen BAG-registratie.

BURO M2R verplaatste tijdens de renovatie de hoofdentree naar de hoek. Het theater heropende in februari 2022. De gemodelleerde kap volgt de oorspronkelijke golvende aluminium buitenvorm die bij de renovatie behouden bleef.

- [Architectuurgids · architect, vorm en gevelbeelden over de Oude Rijn](https://www.architectuur.org/bouwwerk/309/Theater_en_bioscoopcomplex_Castellum.html)
- [Architectenweb · oorspronkelijke opening en indeling](https://architectenweb.nl/nieuws/artikel.aspx?id=6241)
- [BURO M2R · renovatie, nieuwe entree en huidige foyer](https://m2r.nl/project/theater-castellum/)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000013158)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt de glazen foyer, de grote zaal en toneeltoren onder één golvende huid, en de lagere bioscoopvleugel. De gemodelleerde dwarsdoorsneden laten de brede, lichte bolling aan het Rijnplein en de steile kromming naar de toneeltoren zien. Het raamritme van de gevel aan de Oude Rijn, het grote glasvlak in de toneeltorenwand en de puien aan de pleinzijde zijn uitgevoerd in reliëf.

BAG bepaalt de footprint. De hoogte volgt gemeten dakvlakken in 3DBAG en AHN5. Het representatieve maaiveld aan de pleinzijde is +1,41 m NAP. De plint loopt door tot de lagere kade aan de Oude Rijn. De hoogste AHN5-cel op een dakinstallatie meet +25,60 m NAP. De hoogste gemodelleerde dakinstallatie komt op +25,57 m NAP. De modelbeelden zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's bekeken.

De tussenliggende kapkromming, glasreliëfs, enkele lage entreevolumes, gegroepeerde zonnepanelen en installaties zijn vereenvoudigd of geschat. De voet volgt de BAG-contour met een overlap van 100,0% op één decimaal. Van 9.234 getoetste AHN5-cellen ligt 96,3% binnen 1 m van het modeldak, met gemiddeld 0,30 m absolute afwijking.

## Print en plaatsing

De binaire STL op 1:1000 meet 38,69 × 64,14 × 25,57 mm en bevat 2.528 driehoeken in één gesloten volume. Na opslag in float32 heeft elke rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Boven het printbed zijn er geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart](http://localhost:3000/kaart/52.12964/4.66217/200/1x1/0). Bekijk vanaf de Oude Rijn hoe de golvende kap omhoogloopt naar de toneeltoren en controleer de glazen foyer aan het Rijnplein en de aansluiting op het noordelijke buurpand.

Genereer de JSON, GLB en STL met `node scripts/generate-theater-castellum.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 110 × 110 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
