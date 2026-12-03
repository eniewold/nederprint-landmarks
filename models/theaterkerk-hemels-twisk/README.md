# Theaterkerk Hemels (Twisk)

Vereenvoudigd model van de voormalige hervormde kerk aan de Dorpsweg 121 en haar westtoren op nummer 121A. De kerk wordt in 1395 al vermeld. De beide delen hebben ieder een eigen BAG-pand en rijksmonumentnummer.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `theaterkerk-hemels-twisk.glb` | Model in meters, Y omhoog, met de node `building:theaterkerk`. |
| `theaterkerk-hemels-twisk.json` | Plaatsing in RD en de twee te vervangen BAG-panden. |
| `theaterkerk-hemels-twisk-1-1000.stl` | Gesloten printmodel in millimeters, circa 43,54 × 11,95 × 38,70 mm. |

De oorsprong ligt bij het midden van het schip op RD (132913, 528528). De lokale +X-as volgt de nok 7,77° linksom vanaf RD-oost, richting het koor. De toren staat aan de −X-zijde. Voor de hoogte gebruikt de kaart meetpunten op het kerkterrein. Het AHN bij de toren geeft circa NAP +0,66 m. Voor de export gebruikt het model een terugvalhoogte van 42,91 m ten opzichte van de WGS84-ellipsoïde, gemeten in het PDOK-terrein.

## Bouwvorm en schattingen

- Twee zadelkappen met een daksprong van 1,53 m, het vijfzijdig gesloten koor met afzonderlijke schilden, en het lage gemetselde koorportaal met zadeldak. De hoofdvorm en de steunbeerposities volgen de BAG-contouren. Hoogtes en dakhellingen volgen AHN en de dakvlakken uit 3D BAG. De westelijke en oostelijke nok liggen in het model 12,77 en 14,30 m boven de voet.
- De toren heeft een afgeschuinde plint, drie geledingen, een borstwering en een achtzijdige gemetselde spits. De breedtes van de spits volgen de AHN-omhullende, die boven NAP +22 à +23 m versmalt en een hoogste rasterpunt van NAP +38,90 m geeft. Uit de omhullende is de modeltop geschat op 38,70 m boven de voet. De historische beschrijving vermeldt een torenhoogte van circa 46 m. De kaartgeometrie volgt de recente hoogtegegevens en het gefotografeerde silhouet.
- De hoogtes van de torenversnijdingen, het ritme en de breedte van de nissen, het formaat van de wijzerplaten, de steunbeerprofielen en de portaalgoot zijn vereenvoudigd of geschat aan de hand van foto's. De rechthoekige vensters in het lagere schip en de spitsboogvensters van schip en koor zijn ondiepe nissen. De galmgaten en de vakjes in de gemetselde borstwering zijn eveneens blind gemaakt voor steunvrij printen.
- De windhaan, de kruisen, de wijzers en roeden, smalle goten, vlakke dakramen en kleine gemetselde details in de spits vervallen wegens hun geringe dikte op 1:1000. Pastorie, kerkhof en ommuring vallen buiten het model.

## Controle

Het generatorscript levert één gesloten volume met genus 0 en 2.914 driehoeken. De overhangcontrole vindt boven de voet geen ondervlakken steiler neerwaarts dan 45°. De vier schuine aanzichten zijn vergeleken met de PDOK-gebouwtegels die de app gebruikt. Aan alle kanten herstelt het model de ontbrekende spits en de torengeledingen. In het noordoosten vallen de dakvlakken van de koorsluiting en steunberen rond het koor op, in het zuidoosten het koorportaal en het vensterritme, in het zuidwesten de toreningang en de daksprong en in het noordwesten de nissen van de toren en de lage schiptraveeën.

## Bronnen

- BAG/3D BAG (CC BY 4.0), [kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000001077) en [toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000015411).
- PDOK [AHN DTM en DSM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- Rijksdienst voor het Cultureel Erfgoed, [kerk 30714](https://monumentenregister.cultureelerfgoed.nl/monumenten/30714) en [toren 30715](https://monumentenregister.cultureelerfgoed.nl/monumenten/30715).
- Herma M. van den Berg, [Westfriesland, Tessel en Wieringen](https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0026.php), figuur 53 en plaat XCVI-201.
- [Breddels Architecten](https://www.breddels.nl/nieuws/theaterkerk-hemels-in-twisk-valt-in-de-prijzen/) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hemels_Theaterchurch) voor schuine foto's.

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
