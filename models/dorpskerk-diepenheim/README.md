# Dorpskerk in Diepenheim

De Dorpskerk aan Grotestraat 1 heet ook de Johanneskerk. Het eenbeukige bakstenen kerkgebouw uit 1679 met de gerfkamer is rijksmonument 12874. De laatmiddeleeuwse westtoren is afzonderlijk beschermd als rijksmonument 12875. Het kerk-BAG-pand `1735100000055462` beslaat 303,34 m² en overlapt het aparte torenpand `1735100000022262`. De kaart laadt beide, zodat het model beide identificaties vervangt. [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/12874), [Torenregister](https://www.monumenten.nl/monument/12875), [3D BAG-kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000055462), [3D BAG-toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000022262).

De RD-oorsprong is [234324, 468725]. De lokale x-as loopt van de westtoren naar het rechte koor en is −5,34° gedraaid ten opzichte van RD-oost. Het mediane maaiveld rond de kerk ligt op 13,93 m NAP. De nok van het schip ligt op circa 27,42 m NAP. Het hoogste AHN6-punt op de torenspits meet 47,27 m NAP. De modelspits eindigt op 47,18 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De zaalkerk, het oostelijke dakschild, de gerfkamer onder het lessenaarsdak en het kleine zuidportaal zijn afzonderlijke bouwdelen met aansluitende dakvlakken. De ingesnoerde achtzijdige spits staat op de westtoren met vier geledingen, met op iedere zijde een tweedelig spitsbogig galmgat. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, de PDOK-luchtfoto, schuine exterieurfoto’s en een archiefbeeld. De twee PDOK-gebouwmeshes geven de bovenkant van de spits onvolledig weer. AHN6 en de foto’s geven de vorm en hoogte van de volledige spits. [Zuidgevel en gerfkamer in het RCE-archief](https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_met_kerktoren_-_Diepenheim_-_20351581_-_RCE.jpg), [Schuine gevelbeelden](https://www.visithofvantwente.nl/attracties/religieuze-gebouwen/1693-pkn-johannes-kerk/).

Geschat zijn de overgang van de toren naar de spits, de precieze positie van de vensters aan de noordzijde, de profielen van de lijsten en de diepte van de gevelopeningen. Galmgaten, zuidportaal, westingang en klokplaten zijn vereenvoudigd tot blinde uitsparingen. Roeden, galmlamellen, windvaan en kleine ornamenten vervallen op deze schaal.

De STL op 1:1000 meet 31,4 × 13,8 × 34,0 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-dorpskerk-diepenheim.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.20092/6.54756/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
