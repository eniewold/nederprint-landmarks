# Maria Magdalenakerk in Zaandam

De Maria Magdalenakerk aan Kalf 162 staat ook bekend als de Kalverkerk. Evert Margry ontwierp de neogotische kerk, die in 1885–1887 werd gebouwd. De kerk en de aangebouwde pastorie delen BAG-pand `0479100000000780`. De gemeten BAG-contour beslaat 1.034,17 m². [Parochie](https://zaanskatholiek.nl/), [Bisdom Haarlem-Amsterdam](https://bisdomhaarlem-amsterdam.nl/index.php?id=5478&p=news), [Open Monumentendag](https://www.openmonumentendag.nl/monument/h-maria-magdalenakerk-t-kalf/), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000780).

Het model gebruikt RD [117170, 498166] als oorsprong. De lokale x-as loopt van de toren naar het koor en is −65,66° gedraaid ten opzichte van RD-oost. Het maaiveld rond het pand is circa −0,33 m NAP. De nok van het schip ligt op 16,46 m NAP, de dwarskap op 16,95 m NAP en het schilddak van de pastorie op 13,17 m NAP. Het hoogste AHN-punt op de torenspits ligt op 48,75 m NAP. De modelspits eindigt op 48,72 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De topgevels, het driezijdig gesloten koor, de steunberen, de toren en de pastorie met het tussenlid zijn gebouwd uit aansluitende bouwdelen en dakvlakken. In vier schuine aanzichten zijn schip, zijtoppen, dwarskap, koor en pastorie gecontroleerd tegen de PDOK-gebouwgeometrie uit de kaart en tegen schuine foto’s. De PDOK-mesh eindigt circa 32,27 m boven haar gebouwbasis. De aanvullende naaldspits volgt de AHN-metingen en de gefotografeerde overgang van het vierkante torenlichaam naar de slanke spits. [Dronefoto van Pascal Fielmich](https://www.ditisdezaanstreek.nl/luchtfoto-zaanstreek/2022/12/27/luchtfoto-h-maria-magdalena-kalverkerk-t-kalf/), [Detailfoto’s](https://commons.wikimedia.org/wiki/Category:Maria_Magdalenakerk_(%27t_Kalf)), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0191.php).

Geschat zijn de exacte doorsnede en ribben van de spits, de afmetingen en diepte van het portaal, het roosvenster, de galmgaten en de overige gevelopeningen. De kleinere dakkapellen, schoorstenen, steunbeerdetails en delen van de lage aanbouwen zijn vereenvoudigd voor de schaal. De vensters zijn blinde uitsparingen en de spits en andere onderdelen vormen samen één gesloten volume.

De STL op 1:1000 meet 50,2 × 35,8 × 49,8 mm. De vlakke basis begint op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken zijn.

```powershell
node scripts/generate-maria-magdalenakerk-zaandam.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.46993/4.83047/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
