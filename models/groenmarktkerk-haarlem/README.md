# Groenmarktkerk, Haarlem

De voormalige rooms-katholieke Antonius van Paduakerk aan de Nieuwe Groenmarkt is in 1843–1844 gebouwd naar ontwerp van Tilman-François Suys, in aangepaste vorm uitgevoerd door W.D. van der Horst. De driebeukige hallenkerk met neoclassicistische voorgevel is rijksmonument 19610. De gemeenschap re:connect is sinds januari 2025 eigenaar en ontwikkelt het gebouw als plek voor vieringen en ontmoeting. Het model omvat kerk, geveltoren en de lage noordwestelijke aanbouw binnen BAG-pand `0392100000064380`.

## Bronnen en maten

- [Monumentenregister via Monumenten.nl](https://www.monumenten.nl/monument/19610), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php) en [re:connect](https://groenmarktkerk.com/english/) voor de bouwgeschiedenis, de huidige gevel en het huidige gebruik.
- [Gevel- en archieffoto’s](https://commons.wikimedia.org/wiki/Category:Groenmarktkerk) voor de vier pilasters, fronton met wapenreliëf, het portaal, de nissen, het gevelbeeld en het houten torentje met koperen spits. De [foto van de Zoetestraat](https://commons.wikimedia.org/wiki/File:RM19610_Haarlem_-_Zoetestraat_-_Groenmarktkerk_(achter).jpg) toont het decoratieve paneel onder de achterste kroonlijst.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de omtrek van ongeveer 942 m², daklichten en de oriëntatie. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000064380) levert de hellingen van het hoofddak en achterschild.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. Het gebruikte maaiveld ligt op +2,22 m NAP. De nok ligt rond +24,2 m NAP. Het hoogste bruikbare DSM-meetpunt op de koperen spits ligt op +37,63 m NAP. De modelspits eindigt bij de geschatte koperen punt op +38,08 m NAP.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. Het omvat de verspringende bakstenen zijgevels, het achterschild, de drie daklichten, de platte aanbouw, de pilastergevel met fronton, het portaal en de geveltoren. De exacte spitsvorm, de maatvoering van torenlijsten, daklichten, pilasters, portaal en nissen zijn geschat uit de foto's. De gevelornamenten, het beeld in de middennis en het achterpaneel zijn als vereenvoudigd reliëf uitgevoerd. De zijgevels delen een groot deel van hun muren met andere panden, waardoor daar minder fotodetail beschikbaar is.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-groenmarktkerk-haarlem.mjs`. Het GLB heeft één gesloten node `building:kerk` van 2212 driehoeken. Het model meet 40,32 × 28,96 m en reikt van −0,50 tot +35,86 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 40,32 × 28,96 × 36,36 mm, met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component, heeft genus 0 en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie, gevel- en archieffoto’s en de luchtfoto.

[Controlekaart](http://localhost:3000/kaart/52.38284/4.63372/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38284/4.63372/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
