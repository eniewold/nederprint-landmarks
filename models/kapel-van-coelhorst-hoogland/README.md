# Kapel van Coelhorst (Hoogland)

De Kapel van Coelhorst aan de Coelhorsterweg 35 is rijksmonument 38592. De eerste bekende vermelding van de aan Sint-Nicolaas gewijde kapel dateert uit 1363. De twee puntgevels en de kap dateren van het herstel in 1759. De kapel wordt sinds 1843 gebruikt als mausoleum en is in 2002 gerestaureerd.

## Inmeting en modelopbouw

- RD-oorsprong `[152312, 466176]`. De lokale x-as draait −0,96° vanaf RD-oost en loopt van de westelijke ingang naar de oostgevel.
- Het model vervangt het BAG-pand `0307100000338534` van 94,58 m². De modeldoorsnede bij de basis bedekt daarvan 94,56 m². Met circa 9,17 m hoogte tot de hoofdnok voldoet de kapel aan de profieldrempels voor een eigen landmarkmodel.
- AHN6 bevat op deze plek lege hoogterasters. AHN5 meet een maaiveld rond 2,38 m NAP en een daknok van 11,55 m NAP. Het dwarsprofiel is langs de lengteas doorgetrokken tussen de twee puntgevels.
- De dakruiter is afgeleid uit de westelijke nokhoogten in AHN4 en AHN5. De hoogste aan de dakruiter toegewezen AHN5-cel ligt op 15,26 m NAP. De modelspits eindigt op 15,43 m NAP. Hogere, buiten de nok voorkomende retouren volgen het bladerdak van de omringende bomen.
- De ingangstrap, het westportaal, de kleine zijvensters en de openingen in de oostgevel en de houten dakruiter volgen de gevelbeelden. Geschat zijn het uiteinde en het gebogen begin van de kleine spits, de precieze maatvoering van de trap en vensternissen en de fijne geveldetails. De windhaan en smalle metselwerkdetails zijn weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine foto's. Het rechthoekige grondplan en het doorlopende zadeldak sluiten aan op de reconstructie. De foto's bevestigen de dakruiter aan de westzijde en het verschil tussen de westelijke ingang en de kleine oostelijke openingen.

Het model bestaat uit één gesloten lichaam met genus 0 en 514 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 11,3 × 9,1 × 13,8 mm.

```powershell
node scripts/generate-kapel-van-coelhorst-hoogland.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.18371/5.34790/200/1x1/0)

## Bronnen

- Rijksdienst voor het Cultureel Erfgoed, kapel en dakruiter. [Rijksmonument 38592](https://monumentenregister.cultureelerfgoed.nl/monumenten/38592)
- Stichting Kapel van Coelhorst, bouwgeschiedenis en restauratie. [Geschiedenis](https://www.kapelvancoelhorst.nl/geschiedenis/), [renovatiefoto’s](https://www.kapelvancoelhorst.nl/renovatiefotos/)
- Bouwkundige waarnemingen tijdens de restauratie in 2002. [Kroniek Monumentenzorg in 2002](https://historisch-amersfoort.nl/wp-content/uploads/2024/07/Flehite-Jaarboek-2003-103-114-jaaroverzicht-Monumentenzorg-in-2002-1.pdf#page=3)
- Schuine gevelbeelden, waaronder RCE 20115244 en 20115245. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kapel_van_Coelhorst)
- Pandgrenzen, hoogten en luchtfoto. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000338534), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
