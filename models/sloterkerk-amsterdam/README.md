# Sloterkerk in Amsterdam-Sloten

De Sloterkerk aan Osdorperweg 28 is een waterstaatskerk uit 1861 naar ontwerp van P.J. Hamer. De westtoren is na de restauratie in 1965 herbouwd. Het model omvat de zaalkerk, de vierkante westtoren en de lage, driezijdig gesloten consistorie. Alle drie liggen binnen BAG-pand `0363100012137946`. [Gemeente Amsterdam](https://www.amsterdam.nl/nieuws/achtergrond/sloten/) · [Rijksmonument 506238](https://monumentenregister.cultureelerfgoed.nl/monumenten/506238)

De RD-oorsprong is [114836, 483970]. De lokale +X-as wijst onder 15,8° tegen de klok in vanaf RD-oost naar de consistorie. Het model gebruikt NAP −0,29 m als grondreferentie. De BAG-contour volgt ook de gemetselde hoeken van het schip. De hoofd- en consistoriekap volgen de LoD2.2-dakvlakken en het AHN. Het AHN meet de scheepsnok rond NAP +14,05 m en de consistoriekap tot circa +6,99 m. De hoogste bruikbare torencel ligt op NAP +29,71 m. De achtzijdige spits is uit de metingen en schuine foto’s aangevuld tot NAP +29,82 m. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012137946) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

De hoogten en verhoudingen van de galmgeleding en frontalen, de portaal- en vensternissen en de gemetselde hoekbekroningen zijn uit foto’s geschat. De lantaarn krijgt blinde galmnissen om de dunne zuiltjes op schaal 1:1000 te vereenvoudigen. Het ijzeren kruis, de windvaan en de roeden zijn weggelaten. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Sloterkerk_(Amsterdam-Sloten))

Genereer de modelbestanden met `node scripts/generate-sloterkerk-amsterdam.mjs` vanuit de hoofdmap. De STL meet 32,02 × 12,53 × 30,61 mm op 1:1000 en vormt één gesloten volume. De generator bevestigt dat geen ondervlakken steun vragen bij 45°. Vier aanzichten van de vorm, toren en consistorie zijn naast PDOK, bronfoto’s en de luchtfoto gecontroleerd.

[Controlekaart](http://localhost:3000/kaart/52.34218/4.79782/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.34218/4.79782/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1296 driehoeken zonder steungroepen.
