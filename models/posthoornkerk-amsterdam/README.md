# Posthoornkerk, Amsterdam

De voormalige kerk van Onze Lieve Vrouw Onbevlekt Ontvangen staat tussen Haarlemmerstraat 124–126 en de Haarlemmer Houttuinen. Pierre Cuypers bouwde schip, koor en vieringtoren in 1860–1863. Het voorportaal en het dubbele torenfront volgden in 1887–1889. De datum 1673 staat in de BAG bij dit pand en gaat vooraf aan beide bouwfases van rijksmonument 1289.

## Bronnen en plaatsing

- De [actuele BAG-contour](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/31822cd6-7de7-5eea-8252-b44069b0bd1d) en [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167529) koppelen de voortorens, de viering, de klaverbladvormige achterpartij en lage aangebouwde volumes aan hetzelfde pand `0363100012167529`. Het model vervangt uitsluitend dat pand. De pastorie en andere aangrenzende panden hebben een eigen contour. Het erfhek aan de Haarlemmerstraat valt buiten de vervanging.
- De RD-oorsprong is [121187, 488273], nabij het midden van het schip. Lokale +X volgt het schip naar de Haarlemmer Houttuinen. De basis beslaat 1055,60 m². Daarvan ligt 1051,25 m² binnen de BAG-contour van 1060,93 m² (99,1% dekking).
- [AHN6](https://service.pdok.nl/rws/ahn/wcs/v1_0) levert NAP 1,95–3,04 m rond het pand en een mediaan van 2,36 m op tien grondmonsters. De basis is vlak op referentie NAP +2,25 m en gebruikt een grondoffset van −0,11 m. Aan de toegang op de Haarlemmerstraat ligt het terrein op circa NAP +2,9 m en bij het koor op circa +2,0 m. De nok van het middenschip ligt rond NAP +28,7 m. De lokale harten van de voortorens zijn (−21,05 / 6,16) en (−21,20 / −5,40). Het hart van de vieringtoren ligt op (14,47 / −0,75).
- [Stadsherstel](https://stadsherstel.nl/monumenten/de-posthoornkerk/) en het [rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/1289) identificeren de kerk. De [plattegrond van Stadsherstel](https://stadsherstel.nl/wp-content/uploads/2020/04/Posthoornkerk-Plattegrond-maten-en-namen.pdf) helpt de gekoppelde kapellen en bouwdelen onderscheiden. De [beschrijving van het ontwerp in het UvA-onderzoek](https://pure.uva.nl/ws/files/858972/70702_09.pdf#page=26) bevestigt de twee transepten, de klaverbladvormige achterpartij en de achtzijdige vieringtoren. De [foto’s en bouwtekeningen bij Amsterdam Monumentenstad](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=4006) tonen de verschillende gevels en profielen. De [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) bevestigt de dakrichting, aansluitingen en rij dakkapellen.

## Model en schattingen

Dakvlakken vormen het hoge middenschip, de lagere zijbeuken, het westtransept, de drie lobben rond de viering en de kapellen. Het model bevat de drie spitse torenkappen, de traptorentjes, steunberen, dakkapellen en blind gemodelleerde spitsboogvensters. In de vergelijking vanuit vier schuine richtingen tegen de PDOK 3D Basisvoorziening en de bronfoto’s herstellen vooral de twee hoge voortorenspitsen, de spits van de vieringtoren en het reliëf rond de entree en lage kapellen het herkenbare silhouet.

AHN6 bevat op de voortorens punten tot NAP +61,76 en +61,61 m en op de vieringtoren tot +53,49 m. De dunne bekroningen hebben schaars gemeten punten. De gepubliceerde [torenhoogte van 64 m](https://amsterdamopdekaart.nl/1850-1940/Haarlemmerstraat/Posthoornkerk) vanaf de voorzijde en de foto’s geven voor beide voortorens een modeltop van NAP +66,90 m. De vieringspits is op NAP +56,00 m geschat vanuit het AHN-profiel en de zijfoto. De exacte knik van de voortorenspitsen, kragen en pinakels, het muurprofiel onder de viering, dakvlakken waar AHN-monsters ontbreken, raamtracering, plintranden en dakkapellen zijn vereenvoudigd of uit de foto’s geschat. Haantjes, kruisjes, afzonderlijke galmborden en fijn metselreliëf zijn samengenomen in het profiel en de blinde nissen voor schaal 1:1000.

## Controle

- Eén gesloten bouwvolume en één GLB-node `building:kerk`. De STL op schaal 1:1000 telt 3792 driehoeken, heeft één component, genus 0 en geen neerwaartse vlakken voorbij 45° boven de printbasis.
- De interne dakvoet van de noordarm overlapt de viering zodat de export geen steunpunt in de aansluiting hoeft aan te maken.
- Modelmaten op 1:1000 zijn 51,94 × 26,45 × 64,65 mm, met vlakke onderzijde.
- [Controlekaart](http://localhost:3000/kaart/52.38127/4.89060/200/1x1/0)
- De generator staat in `scripts/generate-posthoornkerk-amsterdam.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38127/4.89060/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3728 driehoeken zonder steungroepen. De aansluiting van de zijarm op de viering is gesloten. Met beide steuninstellingen zijn de previewgeometrie en de geëxporteerde kerk identiek.
