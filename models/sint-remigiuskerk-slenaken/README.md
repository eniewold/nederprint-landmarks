# Sint-Remigiuskerk (Slenaken)

De kerk aan Grensweg 3 is rijksmonument 39266. Het driezijdige koor dateert uit 1783. De Brusselse architect Jean Wincqs ontwierp het huidige driebeukige hallenschip met ingebouwde westtoren. J. Jos. Pastager voerde de bouw in 1792–1793 uit. De kerk werd op 6 november 1793 ingewijd. De doopkapel en sacristie liggen aan weerszijden van het koor. De sacristie is later vergroot. [Rijksmonument 39266](https://www.monumenten.nl/monument/39266) · [J.F. van Agt, opmeting en bouwgeschiedenis](https://www.dbnl.org/tekst/agt_001zuid01_01/agt_001zuid01_01_0017.php) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/slenaken/remigius)

## Plaats en model

De RD-oorsprong ligt op (188534, 308789). De lokale X-as ligt onder +31,18° ten opzichte van de RD-oostas en loopt van de toren naar het koor. De kerk en beide aanbouwen beslaan één BAG-pand `NL.IMBAG.Pand.1729100001031336` van 330,18 m². De eerstvolgende BAG-panden liggen op 8,99 en 11,70 m. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001031336)

Het laagste DTM-punt ligt bij de sacristie op +144,1317 m NAP. De modelvoet ligt 0,50 m lager. De andere gevelvoeten liggen plaatselijk ongeveer een meter hoger. De terreinankers zijn gecontroleerd in zowel AHN als de app-tegels. De pastorie, kerkhofmuur, vrijstaande grafkruisen en monumenten liggen buiten het kerkmodel. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [HKL Architecten, kerk en afzonderlijke pastorie](https://www.hklarchitecten.nl/projecten/sint-remigiuskerk/)

## Bouwdelen

- Het hallenschip heeft aan weerszijden van de westtoren twee schilden, met een puntgevel aan de koorzijde. De hoofdgoot ligt rond +151,0 m NAP en de nok rond +157,02 m NAP. Beide lange gevels hebben vier rondboogvensters. In de hoge oostelijke topgevel zitten twee kleine luchtogen.
- De westtoren is vierkant en ingebouwd. Aan de voorkant zitten het rondboogportaal, twee oculi aan weerszijden en een hoger rondboogvenster. Op de bovenste geleding zitten rechthoekige galmgaten. De torenkap heeft een brede voet en een ingesnoerde achtzijdige leien spits. De noordelijke spitsvoet draagt de ronde wijzerplaat. [J.F. van Agt, exterieur](https://www.dbnl.org/tekst/agt_001zuid01_01/agt_001zuid01_01_0017.php) · [HKL Architecten, gevelbeelden](https://www.hklarchitecten.nl/projecten/sint-remigiuskerk/)
- Het lagere driezijdige koor heeft twee rondboogvensters in de schuine wanden en een blinde achterwand. Het koordak loopt zijdelings door boven de noordelijke doopkapel en de zuidelijke sacristie. De lage platte uitbreiding heeft een deur aan de oostzijde en een kleine schoorsteen bij de aansluiting op het koor. Het noordelijke missiekruis uit 1875 is als verbonden reliëf met driehoekig kapje uitgevoerd. [Kerkgebouwen in Limburg, gevels](https://www.kerkgebouwen-in-limburg.nl/kerken/slenaken/remigius) · [Hees, straatbeeld uit september 2023](https://www.google.com/maps/@?api=1&map_action=pano&pano=oEkEIcocECjEGdRbGT662A&heading=206.56)

## Geschat en weggelaten

BAG legt de contour vast. De dakvlakken, het maaiveld en de positie van de spits komen uit 3D BAG en AHN. Het hoogste AHN-punt op de spits ligt op +169,128 m NAP. De top van de leien kap is uit de gemeten dakhellingen geschat op +169,32 m NAP. De diepte van de vensters, geprofileerde lijsten, de wijzerplaat, het missiekruis met kapje en de schoorsteendikte zijn uit foto’s vereenvoudigd voor 1:1000. De smalle schoorsteen bereikt +151,10 m NAP. Begroeiing en grafstenen bedekken delen van de zuidelijke sacristiegevel. De kleine vensters daar zijn naar de zichtbare delen geschat.

Het dunne omstraalde kruis op de torenspits, antennes, het raamrooster, galmlamellen, de letters in de chronogramsteen, afzonderlijke consoles en het figuur op het missiekruis zijn te fijn voor deze schaal. De spits is vlak afgewerkt op de minimale printdikte.

## Bestanden

- `sint-remigiuskerk-slenaken.glb` met één gebouwvolume in meters en `sint-remigiuskerk-slenaken.json` met RD-plaatsing, hoogten en vervangend BAG-nummer.
- `sint-remigiuskerk-slenaken-1-1000.stl` en `sint-remigiuskerk-slenaken-1-100.stl` in millimeters, met de voet op Z = 0.
- `scripts/generate-sint-remigiuskerk-slenaken.mjs` genereert de modellen uit gemeten vlakken en vaste bouwdelen.

## Controle

Vier schuine aanzichten zijn naast dezelfde hoeken van de 384-driehoeks PDOK-reconstructie en naast foto’s bekeken. In de fotocontrole is de lage sacristie deels afgedekt vanuit het zuidwesten. Het straatbeeld vanaf Hees, AHN en de opmeting bevestigen de vorm aan de koorzijde. De projectie dekt 99,999% van het BAG-pand. Van de 1.291 cellen die het model en PDOK allebei met AHN kunnen vergelijken ligt 89,54% binnen 1 m tegenover 89,31% bij PDOK. De steile overgangen langs de torenmuren geven de grootste rasterverschillen. Op de spits liggen alle 62 vergelijkbare cellen binnen 2 m. Bij PDOK is dat 98,39%.

Het gesloten model bevat 2.968 driehoeken en meet 24,02 × 17,70 × 25,69 mm op 1:1000. De generator produceert bij herhaling dezelfde bestanden. Three.js opent de GLB. De 45°-controle en de v2- en v3-steunberekening vinden geen steun op beide STL-schalen. Bambu Studio met een P1S-profiel, een 0,4 mm-nozzle, 0,2 mm lagen en PLA Basic maakt op 1:1000 128 lagen tot 25,6 mm met steun uit. De 1:100-STL is 256,88 mm hoog en is digitaal gecontroleerd.

Het model is op dezelfde plek met de landmarkoptie aan en uit op de kaart bekeken. De volledige proefuitsnede van 100 × 100 mm op 1:1000 bevat het hele kerkmodel zonder steunobject. De spits staat op 29,8954 mm boven de onderzijde van de plaat in preview en 3MF. [Controlekaart](http://127.0.0.1:3000/kaart/rd/188534.30/308789.06/1:380/1x1/0.37)
