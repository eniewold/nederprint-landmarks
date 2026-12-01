# Sint-Lambertuskerk (Reuver)

De parochiekerk aan de Karel Doormanlaan is in 1878–1880 gebouwd naar ontwerp van Johannes Kayser. Uitbreidingen in 1907 en 1923 volgden in dezelfde neogotische stijl. De torenspits is in 1957 na oorlogsschade herbouwd. De kerk is rijksmonument 8884. [Rijksmonumentenregister via Monumenten.nl](https://www.monumenten.nl/monument/8884) · [Parochiefederatie Beesel-Reuver-Offenbeek](https://webmaster5945.wixsite.com/parochiesbeesel/kopie-van-geschiedenis-beesel)

## Plaats en hoogte

Het RD-anker ligt op X 203188 en Y 366386. De lokale X-as volgt de hoofdnok van de marktgevel naar het koor, onder +47,47° ten opzichte van RD-oost. Het model vervangt pand `NL.IMBAG.Pand.0889100000259143`. De kerk en de toren vallen samen in dit BAG-pand. De voetafdruk bedraagt 1.156,31 m². [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0889100000259143)

Het maaiveld langs de muren ligt rond NAP +25,20 m. De hoogste hoofdnok ligt op NAP +49,50 m. De echte PDOK-gebouwtegel eindigt bij de toren rond NAP +56,6 m. In AHN loopt de naaldspits door tot het metalen topwerk op NAP +72,93 m. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK 3D Gebouwen](https://api.pdok.nl/kadaster/3d-basisvoorziening/ogc/v1/collections/gebouwen)

## Model op 1:1000

Drie evenwijdige zadeldaken, twee dwarse kappen en de lagere aanbouwen zijn uit afzonderlijke dakvlakken opgebouwd. Aan de markt staan drie trapgevels met portalen en het ronde roosvenster. Aan de koorzijde staan drie rechte sluitingen met spitsboogvensters. De zuidoostelijke toren heeft vier geledingen, haakse steunberen, twee galmnissen per gevel en een ingesnoerde achtzijdige spits met kleine klokhuisjes.

De geledingen, kroonlijst, knik van de spits, klokhuisjes, dakkapellen, trapgeveldetails, portalen en vensternissen zijn geschat uit foto's. De leien spits eindigt op NAP +71,20 m. De bovenste 3,46 m loopt uit tot een achtkant van 0,90 m breed voor de 1:1000-print. Het fijne maaswerk, het metalen kruis en de haan zijn weggelaten. [J.P. de Koning, RCE, 2001](https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_terzijde_staande_kerktoren_-_Reuver_-_20354285_-_RCE.jpg) · [Joris, oktober 2010](https://commons.wikimedia.org/wiki/File:Lambertuskerk_-_Reuver-7.JPG) · [Sander van Daal, Kerkgebouwen in Limburg, juni 2007](https://www.kerkgebouwen-in-limburg.nl/kerken/reuver/lambertus)

De [GLB](sint-lambertuskerk-reuver.glb) bevat één gesloten onderdeel `building:kerk`. De [catalogus-JSON](sint-lambertuskerk-reuver.json) geeft de kaartplaatsing. De [STL op 1:1000](sint-lambertuskerk-reuver-1-1000.stl) heeft een vlakke voet en meet 36,43 bij 39,74 bij 46,50 mm.

## Controle

De voetafdruk dekt 99,42% van het BAG-raster. Van 4.373 AHN-meetpunten binnen de voetafdruk valt 87,72% binnen 1 m van het model en 91,81% binnen 2 m. De open steeg tussen kerk en Heilig Hartklooster is 5,34 m breed op het smalste punt. De vier schuine renders zijn naast de PDOK-reconstructie en grondfoto's bekeken. Van de verste koorsluiting is de contour op de luchtfoto gecontroleerd. De nissen aan die zijde volgen de zichtbare koorgevels.

Op de kaart staat de kerk met haar toren aan de markt en wisselt de landmarkschakelaar tussen model en PDOK-pand. De volledige kerk met spits past in de proefuitsnede van 100 bij 100 mm op 1:1000. De 3MF bevat geen steunonderdeel voor de kerk. In Bambu Studio met een nozzle van 0,4 mm en een laaghoogte van 0,2 mm eindigt de laatste laag op 46,40 mm, zonder steunlagen of slicerwaarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/203188.25/366385.53/1:380/1x1/0.54)

```sh
node scripts/generate-sint-lambertuskerk-reuver.mjs
```
