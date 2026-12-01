# Heilige Oda en de Heilige Apollonia (Weert)

De Schanskapel staat aan Schansbeemdweg 11 op de Boshoverschans in Weert-Boshoven en is rijksmonument 38462. Het register dateert de Sint-Odakapel omstreeks 1700. De monumentenroute noemt 1722, het jaartal bij het beeld boven de ingang. In het gebouw bleven oudere delen van een houtskelet bewaard. De kapel is in 1985 gerestaureerd. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/38462) · [Open Monumentendag](https://www.openmonumentendag.nl/monument/sint-odakapel-met-boshoverschans/) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/boshoven/oda-en-apolloniakapel-boshoven)

## Grondslag en bouwdelen

- Het model vervangt het bestaande BAG-pand `0988100000000731` van 116,43 m². De oorsprong is RD `[175688, 362706]`. De lokale +X-as volgt de pannen nok van de westelijke voorgevel naar het oostkoor, onder +0,546° ten opzichte van oost. De iets uiteenlopende muren, driezijdige oostsluiting en vijf gemeten dakvlakken volgen de BAG-contour en de 3D BAG. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000000731) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Het plaatselijke laagste bemonsterde kaartmaaiveld is +77,2446 m ellipsoïdaal. De overeenkomstige AHN-terreincel ligt op NAP +32,7901 m. De voet van het model reikt 0,43 m onder dit peil. De pannen nok ligt rond NAP +40,55 m, de gemetselde schouder- en tuitgevel op +41,35 m. De PDOK-reconstructie bevat alleen het schip met koorschilden en bereikt ellipsoïdehoogte +85,12 m. Het AHN meet in de klokkamer een punt tot NAP +42,62 m. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)
- De foto’s tonen de westelijke schoudergevel met getoogde voordeur en beeldnis, drie rondboogvensters per lange gevel, de afzonderlijke oostelijke deur en het erboven gelegen koorvenster. De houten dakruiter heeft een afgeschuinde dakrand en een doorlopend toelopende, ingesnoerde leien spits. De lamellen zijn per zijde in drie gegroepeerde ondiepe groeven vertaald. [Noordwestfoto](https://www.openmonumentendag.nl/monument/sint-odakapel-met-boshoverschans/) · [Zuidwestfoto](https://www.kerkgebouwen-in-limburg.nl/files/833/h222/ext4.jpg) · [Noordoostfoto](https://heel-heelderpeel.vvvmiddenlimburg.nl/nl/locatie/st-odakapel-en-de-boshoverschans) · [Zuidoostfoto RCE](https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Boschhoven_-_20038787_-_RCE.jpg)

## Schattingen en schaal

De dakruiter staat op de AHN-puntgroep bij lokaal `[2,83, -0,01]`. De maat van de klokkamer, het aantal zichtbare vlakken en de vorm van de spits volgen foto’s en de luchtfoto. De hoogste leien top op NAP +44,91 m is fotometrisch geschat. Het uiteinde is afgerond tot circa 0,53 m breed op ware grootte. De metalen windwijzer, glasroeden, afzonderlijke pannen, gevelankers en het kleine beeld in de nis zijn voor deze schaal weggelaten. De voor- en achteropeningen zijn blinde, zelfdragende nissen waarvan de hoogtes, verhoudingen en dieptes uit foto’s zijn geschat.

De GLB bevat één gesloten `building:kapel`-volume met 2.760 driehoeken. Het 1:1000-STL meet 18,16 × 7,41 × 12,55 mm inclusief de voet onder maaiveld. Het 1:100-STL is dezelfde geometrie op 181,64 × 74,13 × 125,50 mm. GLB en beide STL’s hebben nul neerwaarts gerichte facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0,00 mm³ steun.

## Genereren

Vanuit de modelrepository

```sh
node scripts/generate-heilige-oda-en-de-heilige-apollonia-weert.mjs
```

De 1:1000-proefuitsnede bevat het hele model en de 3MF zonder steundelen voor het landmark. Bambu Studio maakte 63 lagen tot 12,6 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/175688.28/362706.17/1:380/1x1/0.23)
