# De Nieuwe Kolk (Assen)

## Gebouw en bronnen

De Nieuwe Kolk aan de Weiersstraat werd in 2012 geopend. De Zwarte Hond en Greiner Van Goor Huijten Architecten ontwierpen het complex. Het model omvat het actieve gemengde BAG-pand `0106100000041267` van 10.751,63 m². De culturele functies en woningen delen dit pand. Het vlak tegen het complex gelegen pand uit 1858 aan de Vaart heeft een eigen BAG-registratie.

- [De Zwarte Hond · opzet van het complex, functies en Pelinckhof](https://dezwartehond.nl/projecten/cultureel-kwartier-de-nieuwe-kolk/)
- [Greiner Van Goor Huijten · theater, plattegrond en doorsnede](https://www.ggharchitecten.nl/portfolio/theater-de-nieuwe-kolk-assen/)
- [De Nieuwe Kolk · geschiedenis en huidig gebruik](https://denieuwekolk.nl/over-ons/oorsprong-geschiedenis)
- [Architectuur.org · gevelbeelden uit meerdere richtingen](https://www.architectuur.org/nieuwsitem/2943/Fotoreportage_De_Nieuwe_Kolk_in_Assen.html)
- [Architectenweb · foto van de entree en Weiersstraat](https://architectenweb.nl/nieuws/artikel.aspx?id=29995)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0106100000041267)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt de theaterzalen, toneeltoren, bioscoop, bibliotheek, uitkragende foyer en woonvleugel met verlaagd dakhof. Het hoogste bouwdeel is de rechthoekige toneeltoren. De woonvleugel loopt lager langs de noordelijke en diagonale rand. De centrale dakplaat ligt rond +25,9 m NAP; de woonvleugel rond +32,4 m NAP en de toneeltorencoping rond +39,9 m NAP. De hoogste installatie meet +41,05 m NAP in AHN4 en komt in het model op +40,94 m NAP. Het maaiveld varieert rond het complex. De modelhoogten zijn uitgezet ten opzichte van een representatieve hoogte van +11,16 m NAP.

BAG en 3DBAG geven de contour en dakvlakken. AHN4, orthofoto, echte PDOK-appmeshes en bronfoto's zijn gebruikt voor de vormcontrole. De AHN5- en AHN6-rasterexports leverden op deze locatie geen bruikbare waarden op. De onderkant van de foyeruitkraging heeft oplopende vlakken voor een steunvrije print. Het raamritme, de terugliggende glaspuien, enkele woninguitbouwen en dakdetails, waaronder de zonnepanelenvelden, zijn vereenvoudigd of geschat.

De voet overlapt de BAG-contour voor 100,0% op één decimaal. Van 41.906 getoetste AHN4-cellen ligt 88,4% binnen 1 m van het gemodelleerde dak, met gemiddeld 0,76 m absolute afwijking. De aanzichten zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's gecontroleerd.

## Print en plaatsing

De binaire STL op 1:1000 meet 153,03 × 153,08 × 30,83 mm. Alle 3.824 driehoeken vormen één gesloten volume. Na opslag in float32 heeft iedere rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Er zijn boven het bed geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart met het hele complex in beeld](http://localhost:3000/kaart/52.994714/6.557953/200/1x1/0). Bekijk vanaf het Pelinckhof de driehoekige foyer, de hoge toneeltoren en de lagere woonvleugel rond het dakhof.

Genereer de JSON, GLB en STL met `node scripts/generate-de-nieuwe-kolk.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 200 × 200 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
