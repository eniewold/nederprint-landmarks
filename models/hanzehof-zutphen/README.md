# Hanzehof en Buitensociëteit (Zutphen)

## Gebouw en bronnen

Het model toont het huidige Hanzehofcomplex aan de Coehoornsingel 1. De monumentale Buitensociëteit, schouwburg en Muzehofvleugel vormen één actief BAG-pand `0301100000004019` van 4.141,88 m². De stenen concertzaal van Derk Lijsen opende in 1891. In 1977 kwam de uitbreiding van de Hanzehof in gebruik. De grote schouwburgzaal en het hoge toneelhuis dateren uit de verbouwing van 2005–2006.

De gemeente werkt aan het toekomstige Hanzehuis. De bestaande concertzaal en grote theaterzaal zijn onderdeel van de plannen. De aangekondigde opening is voorzien op 1 januari 2030. Voor dit model is de bestaande bebouwing aan de hand van luchtfoto’s en actuele gevelbeelden gecontroleerd.

- [Tijdbeeld · bouwhistorie, uitbreiding en toneeltoren](https://www.tijdbeeld.com/projecten/82/zutphen)
- [Huurman Bouwhistorie · concertzaal en bestaande gevelbogen](https://www.huurmanbouwhistorie.nl/projecten/buitensocieteit-zutphen)
- [Gemeente Zutphen · planning van het toekomstige Hanzehuis](https://zutphen.nl/projecten/nieuwe-cultuurcentrum/mecanoo-architecten-ontwerpt-hanzehuis)
- [Hanzehof · ingang en Coehoornsingel](https://hanzehof.nl/nl/contact/)
- [De Stentor · luchtfoto van het bestaande complex](https://www.destentor.nl/zutphen/miljoenenrenovatie-hanzehof-buitensoos-en-grote-zaal-overleven-sloop-nieuwe-podia-erbij~a6e5f3e9/)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000004019)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt het langgerekte schilddak en de boognissen van de Buitensociëteit, de lage foyer met lichtstraat, de moderne zaal, de hoge toneeltoren en de aansluitende vleugels. BAG bepaalt de contour. De dakvorm is gebaseerd op 3DBAG, AHN4 en orthofotografie. De AHN5- en AHN6-rasterexports leverden hier geen bruikbare hoogtewaarden. De nok van de Buitensociëteit is gemodelleerd op +23,39 m NAP. De hoogste AHN4-cel op de toneeltoren meet +33,93 m NAP. De hoogste gemodelleerde installatie komt op +33,89 m NAP. De modelhoogten zijn uitgezet ten opzichte van een representatieve maaiveldhoogte van +8,19 m NAP bij de toegangen.

De ligging van het dakframe, de boognissen, het glasreliëf, enkele dienstdaken en de dakinstallaties zijn vereenvoudigd of geschat. De voet volgt de BAG-contour met een overlap van 100,0% op één decimaal. Van 15.803 getoetste AHN4-cellen ligt 87,2% binnen 1 m van het modeldak, met gemiddeld 0,68 m absolute afwijking. De aanzichten zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's gecontroleerd.

## Print en plaatsing

De binaire STL op 1:1000 meet 104,09 × 67,02 × 26,90 mm en bevat 3.176 driehoeken in één gesloten volume. Na opslag in float32 heeft iedere rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Er zijn boven het bed geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart met het hele complex in beeld](http://localhost:3000/kaart/52.148361/6.201436/200/1x1/0). Bekijk vanaf de Coehoornsingel de overgang van de Buitensociëteit met schilddak naar de lage foyer en de hoge toneeltoren.

Genereer de JSON, GLB en STL met `node scripts/generate-hanzehof-zutphen.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 150 × 150 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
