# H. Plechelmuskerk in Rossum

De H. Plechelmuskerk aan Thijplein 3 is rijksmonument 511937. Clemens Hardeman ontwierp de kruiskerk in een aan de Delftse School verwante stijl. De huidige kerk werd in 1939–1940 gebouwd en in 1941 ingewijd. De later aangebouwde aula valt buiten de monumentale bescherming en hoort bij het huidige kerkvolume. Het BAG-jaar is 1925. Het kerk-BAG-pand `1774100000241831` beslaat 1.152,54 m². De kerkvoet is langs de gedeelde BAG-grens gecontroleerd op overlap met buurpand `1774100000251703`. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/511937), [Geloofsgemeenschap Rossum](https://www.geloofsgemeenschap-rossum.nl/gebouwen/r-k-plechelmuskerk-is-een-rijksmonument/), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1774100000241831).

De RD-oorsprong is [259588, 486024]. De lokale x-as loopt van de toren naar het koor en is −30,40° gedraaid ten opzichte van RD-oost. Het mediane maaiveld rond de kerk ligt op 27,25 m NAP. De nok van het schip ligt op circa 44,52 m NAP, die van het koor op 42,55 m NAP. Het hoogste AHN6-punt op de spits meet 64,395 m NAP. De leien modelspits eindigt op 65,23 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De geknikte langskap, lage transeptkappen, het vijfzijdige koor, de sacristieën en de aula zijn gemodelleerd met dakvlakken. De twee westkapellen, het klokkestoeltje boven de overgang van schip naar koor en de terugliggende spits op de vierkante toren zijn afzonderlijke bouwdelen. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, archiefbeelden en exterieurfoto’s. De PDOK-mesh bevat de voet van het torendak. De leien spits en het klokkestoeltje zijn aangevuld uit AHN6 en de gevelbeelden. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Plechelmuskerk,_Rossum,_Dinkelland), [Zuidgevel](https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Rossum_-_20190959_-_RCE.jpg), [Noordoostgevel](https://commons.wikimedia.org/wiki/File:Zicht_op_de_noordoostgevel_van_de_kerk_met_de_omgeving_-_Rossum_-_20413883_-_RCE.jpg).

De precieze positie van de dakknikken, de kappen van de westkapellen, de afmetingen van de spitsvoet en de hoogte van de leien top, het profiel en de opening van het klokkestoeltje, de profielmaten van de steunberen en de diepte van de gevelopeningen zijn geschat uit de hoogteprofielen en gevelbeelden. Galmgaten, vensters en het klokkestoeltje zijn vereenvoudigd tot blinde nissen. Galmlamellen, maaswerk, kleine dakdetails, wijzers, kruis en windhaan vervallen op deze schaal.

Het STL-model op 1:1000 meet 51,2 × 31,1 × 38,7 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-h-plechelmuskerk-rossum.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.35215/6.92237/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
