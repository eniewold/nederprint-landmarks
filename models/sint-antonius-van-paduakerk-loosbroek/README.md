# Sint-Antonius van Paduakerk (Loosbroek)

De rooms-katholieke kerk aan Dorpsstraat 49 is een gemeentelijk monument. De huidige zaalkerk werd vanaf 1912 gebouwd naar ontwerp van Jos Margry, ter vervanging van de noodkerk. Het Antoniusfonds droeg bij aan de bouw. De kerk is in gebruik bij de geloofsgemeenschap van de Parochie Heilige Augustinus.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (163425, 410110). De lokale X-as loopt van de westelijke aanbouwen naar het oostelijke koor, 23,56° met de klok mee vanaf RD-oost.
- De binaire STL meet 29,83 × 19,90 × 29,02 mm op schaal 1:1000.

De kerk met haar bouwkundig verbonden lage aanbouwen vervangt BAG-pand `1721100000006734`. Dorpshuis De Wis en het aanpalende woonpand hebben elk een eigen BAG-contour. De zes maaiveldmonsters liggen langs en rondom de kerk en meten NAP +7,40 tot +7,74 m. Het model hanteert +7,40 m als nulpunt en een vlakke voet 0,55 m daaronder. De maaiveldcorrectie van de catalogus bedraagt −0,08 m.

Genereer de bestanden met `node scripts/generate-sint-antonius-van-paduakerk-loosbroek.mjs`.

## Bouwvorm en maten

Naast het koor staat aan de straatkant de vierkante toren. Vier gemetselde topgevels met ronde uurwerknissen sluiten aan op de achtkantige spits. Het schip heeft rondvensters boven gekoppelde rondboogvensters. Het rond gesloten koor heeft een lager afgeschuind dak, met smalle rondboogvensters in de wandvlakken. Lagere zijkappen, sacristie en westelijke aanbouwen volgen de omtrek van het kerkgebouw.

De BAG-contour beslaat 431,93 m². De LoD2.2-dakvlakken en de PDOK-luchtfoto bepalen de kapvormen en aansluitingen. De hoofdnok van het schip ligt op NAP +22,22 m, de lagere koornok rond +19,90 m. De hoogste AHN-DSM-cel van de spits ligt op NAP +35,87 m, ter hoogte van RD circa (163437, 410112). LoD2.2 reconstrueert slechts het onderste deel van de torenbekroning. De aanzet, vier torentoppen, ronde nissen, dieptes van de rondboogvensters en kleine aansluitingen van de lager gelegen daken zijn deels uit foto's geschat. Slanke windvaan, wijzers, baksteendetails en glasroeden zijn op deze schaal weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 2098 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Inventarisatie religieus erfgoed gemeente Bernheze](https://api1.ibabs.eu/publicdownload.aspx?id=a102737c-ab90-46a6-976f-859664572364&site=bernheze), [Erfgoed Brabant](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-antonius-van-paduakerk-11/) en [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-antoniuskerk-in-loosbroek) voor identiteit, architect en geschiedenis.
- [Parochie Heilige Augustinus](https://parochieheiligeaugustinus.nl/locaties/loosbroek/) voor het kerkgebruik.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000006734), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contour, oriëntatie en hoogtes.
- [Kooraanzicht op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Loosbroek,_kerk_foto3_2010-04-10_14.36.JPG), [straatbeeld van Henk Buijks](https://www.bhic.nl/ontdekken/verhalen/de-antoniuskerk-in-loosbroek) en [recent straatbeeld in het Brabants Dagblad](https://www.bd.nl/bernheze/rommel-en-antiekmarkt-in-loosbroek-om-onderhoud-kerk-te-kunnen-betalen~a5bdad6f/) voor de gevelgeleding en bekroning.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.67972/5.50902/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2098 driehoeken zonder steungroepen. De Wis en het westelijke woonpand blijven zichtbaar als afzonderlijke panden.
