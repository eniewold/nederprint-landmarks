# Nieuwe Kerk Huizen

Kanzo nederprint-landmarks#3001. De Nieuwe Kerk aan de Brede Englaan 28 is in 1924 naar ontwerp van G. van Hoogevest gebouwd en als tweede hervormde kerk in gebruik genomen. De gemeente gebruikt het gebouw nog voor erediensten.

## Bronnen en maatvoering

- [Kerkenvisie van de gemeente Huizen](https://www.huizen.nl/_flysystem/media/gebedshuis-in-beeld-huizen-gecomprimeerd.pdf#page=20), [schuine gevelbeelden](https://www.tgooi.info/huizen/nieuwekerk.php) en [kerkdiensten](https://kerkdienstgemist.nl/stations/1603-Nieuwe-Kerk-Huizen/events/live).
- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0406100000006677), [AHN DTM en DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het ene BAG-pand 0406100000006677 bevat de kerk, hoektoren en aangebouwde ruimten. De voetafdruk is 721,28 m². Oorsprong RD [144622, 478330]. De hoofdas draait −49,5°, met +X naar de oostelijke nevenvolumes. Het maaiveld rond het pand is circa +7,34 m NAP.

## Opbouw en print

Het schip, beide dwarsarmen en de lagere ruimten hebben eigen gemeten dakvlakken. De nok van het schip ligt op +24,68 m NAP. De hoekgeplaatste toren heeft een korte vierzijdige kap. De hoogste AHN-retour ligt op +40,59 m NAP. De spitspunt is op +41,08 m NAP gezet op basis van de gemeten dakhellingen en foto’s. Onder de kap zijn de wijzerplaat, grote galmsleuf en doorlopende hoeklijnen als reliëf uitgevoerd. De vorm van deze nissen, het voorportiek en de lagere aansluitingen is geschat.

De GLB bevat één gesloten gebouwvolume met 1918 driehoeken. Het STL meet 41,31 × 28,39 × 34,29 mm op 1:1000, met een vlakke voet. De generator controleert op neerwaartse vlakken steiler dan 45° boven de voet.

- **Herbouwen:** `node scripts/generate-nieuwe-kerk-huizen.mjs`

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.29287/5.23513/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
