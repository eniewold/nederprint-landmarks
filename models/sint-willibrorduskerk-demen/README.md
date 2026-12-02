# Sint Willibrorduskerk (Demen)

De kerk aan Maasdijk 69 is in 1857–1858 gebouwd naar ontwerp van P.J.H. Cuypers. Cuypers liet in 1890 de middeleeuwse noordwesttoren ommantelen, verhogen en van een nieuwe spits voorzien. De traptoren staat tussen de toren en het schip.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog.
- De catalogus-JSON plaatst de kerk op RD [171815, 425307]. De lokale +X-as volgt de schipnok naar het oosten, onder 0,90° ten opzichte van RD-oost. +Y wijst naar de Maasdijk.
- De binaire STL meet 35,19 × 21,41 × 42,93 mm op schaal 1:1000.

Het model vervangt BAG-pand `0828100001487852`. Vijf maaiveldmonsters liggen aan de voet van de kerk langs het kerkhof en het koor. De voet van het model ligt 0,50 m onder het lokale nulpunt. De Maasdijk, begraafplaatsen, ommuring en pastorie hebben hun eigen kaartgeometrie.

Genereer de bestanden met `node scripts/generate-sint-willibrorduskerk-demen.mjs`.

## Bouwvorm en maten

De eenbeukige zaal heeft vijf traveeën, een tuitgevel op het westen met twee kleine tribune-uitbouwen, een smaller koor van twee traveeën met 5/8-sluiting en een zeskante dakruiter. De sacristieën, biechtstoelnis en latere aanbouwen zijn herkenbaar aan hun lagere dakvormen. De vierkante noordwesttoren heeft diagonale steunberen, een westelijk portaal, een octogonale traptoren, vier dakkapellen aan de dakvoet, galmgaten, ronde kloknissen en een ingesnoerde spits.

De BAG-contour levert de plattegrond. Het 0,5 m AHN-raster en de LoD2.2-dakvlakken geven de schipnok op NAP +26,46 m, de goot op circa +19,4 m en de hogere koorgoot rond +21,59 m. De torendakvoet ligt rond +30,24 m en de hoogste AHN-metingen van de spits liggen bij +50,2 m. De hoogste maten van de fijne dakruiter en traptoren zijn mede aan de hand van foto's bepaald.

Uit fotoverhoudingen zijn de geledingen en steunbeerafzaten, profielen van de spitsen, de kleine dakkapellen, de verdeling en diepte van de vensters, de kloknissen, plintdetails en portalen geschat. Het model laat glas, maaswerk, losse kruisen, windvanen, haantjes en fijn metselreliëf weg. De open delen van de klokkenvensters en de dakruiter zijn bij deze schaal geschematiseerd.

## Geometriecontrole

De generator controleert de verbondenheid van het gesloten volume en de hoek van neerwaarts gerichte vlakken boven de vlakke voet. De STL heeft status `NoError`, genus 0 en 3314 driehoeken. De controle vond geen ondervlakken steiler dan 45° boven de voet.

Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwtegel en het beschikbare fotomateriaal. Op de kaart staat de kerkvoet onder aan de dijk. De uitsnede van 200 × 200 mm op schaal 1:1000 bevat het hele model. De 3MF-mesh en previewgeometrie zijn bytegelijk met en zonder ondersteuning. De preview bevat geen steunonderdelen.

## Bronnen

- [Rijksmonument 32378](https://monumentenregister.cultureelerfgoed.nl/monumenten/pdf/32378) en [cultuurhistorische waardenkaart van de gemeente Oss](https://data.oss.nl/sites/default/files/open-data/17-rapport-toelichting-bij-chwk-oss-deel2.pdf#page=41) voor bouwgeschiedenis en bouwdelen.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001487852), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Westgevel](https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_kerktoren_-_Demen_-_20348521_-_RCE.jpg) en [zuidwestgevel](https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_-_Demen_-_20348522_-_RCE.jpg), IJsbrand Heins, Rijksdienst voor het Cultureel Erfgoed, CC BY-SA 4.0.
- [Noordoostaanzicht, juli 2025](https://commons.wikimedia.org/wiki/File:2025_Demen,_Sint-Willibrordtsjerke.jpg), RomkeHoekstra, CC0 1.0.
