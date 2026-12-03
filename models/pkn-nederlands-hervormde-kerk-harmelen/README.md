# PKN Nederlands Hervormde Kerk (Harmelen)

De hervormde kerk aan het Kerkplein 1 is een laatgotische eenbeukige kruiskerk en rijksmonument 20825. De bouwkern dateert uit omstreeks de 15e eeuw. Na een brand door blikseminslag in 1900 werd zij in 1901–1902 in hoofdzaak in de oude vorm herbouwd naar ontwerp van E.G. en J.C. Wentinck, met advies van P.J.H. Cuypers. Het model geeft de huidige toestand weer.

## Inmeting en modelopbouw

- RD-oorsprong `[126027, 455980]`. De lokale x-as draait 11,30° vanaf RD-oost en loopt van de westtoren naar het koor.
- Het model vervangt kerk- en torenpand `0632100000021285` van 589,35 m². De horizontale modeldoorsnede bij de basis bedekt daarvan 585,88 m².
- AHN6 bevat op deze plek lege hoogterasters. AHN5 meet een maaiveld rond 1,80 m NAP, een nokhoogte van circa 18,2 m NAP voor het schip, 17,0 m NAP voor het dwarsschip en 16,8 m NAP voor het lagere koor.
- De hoogste terugkaatsing op de torenspits ligt op 41,106 m NAP. De modelspits eindigt op 40,12 m NAP zonder fijne bekroning. De hoge vierkante romp is half ingebouwd, met daarboven de stenen galerij, de driehoekige klokopbouwen en de naaldspits.
- Het brede schip, het dwarsschip, het driezijdig gesloten koor, de kapel naast de toren en de lage portalen volgen de BAG en de gemeten dakvlakken. Spitsboogvensters, steunberen, dakkapellen, de hoofdentree en de klokopbouwen volgen de schuine gevelbeelden.
- Geschat zijn het uiteinde en de voet van de spits, de precieze maatvoering van de klokopbouwen, vensters en portalen, enkele lage dakovergangen en de fijnere profilering van de steunberen. De stenen opengewerkte galerij is op printschaal als doorlopende rand weergegeven. Wijzers, raamroeden, hekwerk en fijne bekroningen zijn weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine foto's. De plein- en zijgevelbeelden bevestigen de westtoren, klokopbouwen, dakkapellen en portalen. De luchtfoto en het zijaanzicht bevestigen de kruisvorm en de lage kooraansluiting.

Het model bestaat uit één gesloten lichaam met genus 0 en 2.592 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 40,7 × 27,2 × 39,0 mm.

```powershell
node scripts/generate-pkn-nederlands-hervormde-kerk-harmelen.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.09132/4.96443/200/1x1/0)

## Bronnen

- Rijksdienst voor het Cultureel Erfgoed, object en datering. [Rijksmonument 20825](https://monumentenregister.cultureelerfgoed.nl/monumenten/20825)
- Hervormde gemeente Harmelen, bouwgeschiedenis, brand en huidige toren. [Geschiedenis en kerkgebouw](https://www.hervormd-harmelen.nl/onze-gemeente/geschiedenis-en-kerkgebouw.html)
- RHC Rijnstreek en Lopikerwaard, herbouw, architecten en stenen galerij. [Nederlands Hervormde Kerk](https://rhcrijnstreek.nl/bronnen/lokale-historie/woerden/harmelen/nederlands-hervormde-kerk-2/)
- Schuine gevelbeelden, waaronder RCE 20102435. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Harmelen), [Reliwiki](https://www.reliwiki.nl/index.php/Harmelen,_Kerkplein_1_-_Hervormde_Kerk)
- Pandgrenzen, hoogten en luchtfoto. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0632100000021285), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
