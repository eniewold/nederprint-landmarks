# Doopsgezinde Kerk in Almelo

De Doopsgezinde Kerk aan Grotestraat 57 in Almelo is een vermaning uit 1684 en rijksmonument 7478. Bij de verbouwing van 1791–1792 verhuisde de ingang naar de Grotestraat en kreeg de kerk haar huidige halsgevel. [Rijksdienst voor het Cultureel Erfgoed](https://monumentenregister.cultureelerfgoed.nl/monumenten/7478), [Doopsgezinde gemeente](https://dgtwente.doopsgezind.nl/doopsgezinde-gemeente-almelo-2/), [Erfgoed Almelo](https://erfgoedalmelo.nl/doopgezinde-kerk/).

De BAG-contour van pand `0141100000008363` beslaat 167,47 m² en omvat de lage volumes aan de achterzijde. De modelas loopt vanaf de Grotestraat naar het achterterrein en is −167,91° gedraaid ten opzichte van RD-oost. De RD-oorsprong is [242011, 486255]. Het maaiveld rond het pand heeft een mediane hoogte van 11,99 m NAP. De nok ligt rond 23,00 m NAP. De gezamenlijke hoogste AHN6-waarde op de nok en de voorgevel is 23,10 m NAP. De top van het fronton is uit de fotoverhoudingen afgeleid en in het model op 23,39 m NAP gebracht. AHN5 gaf op deze locatie een leeg raster. De bruikbare AHN6-uitsnede is gecontroleerd tegen 3D BAG en AHN4. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0141100000008363), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De halsgevel is één verticale doorsnede met ingezwenkte schouders en een driehoekig fronton. De spitsboogvensters en de huidige straatdeur zijn als blinde uitsparingen gemodelleerd. De pilasters, gebogen omlijsting en festoenen liggen in ondiep reliëf op de gevel. De vensterparen achterin zijn afgeleid uit interieurfoto’s. Een archieffoto toont de dichtgezette zuidelijke zijdeur onder een venster. De naburige winkelpanden hebben eigen BAG-identificaties. [Kerkfotografie Nederland](https://kerkfotografie.nl/doopsgezinde-kerk-almelo/), [Schuin zicht vanuit de Grotestraat](https://www.uitinalmelo.nl/wat-te-doen/er-op-uit/2532-doopsgezinde-kerk-almelo/), [Zuidgevel in het RCE-archief](https://commons.wikimedia.org/wiki/File:Dichtgezette_deur_(1684)_in_de_zuidgevel_-_Almelo_-_20276012_-_RCE.jpg).

Vier schuine aanzichten en een afzonderlijk straatfrontaanzicht zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart. De straatfoto’s geven de halsgevel en de decoratie. Voor de achterzijde zijn de dakvorm en achtervolumes met AHN, 3D BAG en de PDOK-luchtfoto gecontroleerd. De hoogte van het fronton, het exacte profiel en de diepte van de geveldetaillering en de precieze positie van de dichtgezette zijdeur zijn geschat. Roeden en gevelletters vervallen op deze schaal.

De STL op 1:1000 meet 26,5 × 8,6 × 12,1 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-doopsgezinde-kerk-almelo.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.35729/6.66449/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
