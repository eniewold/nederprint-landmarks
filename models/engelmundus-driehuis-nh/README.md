# Sint-Engelmunduskerk, Driehuis

Neogotische kruisbasiliek van Arnold Bruning aan de Driehuizerkerkweg 113. De kerk is gebouwd in 1893, in 1894 in gebruik genomen en is een gemeentelijk monument. De parochie gebruikt het gebouw nog voor vieringen. Kerk, westtoren, dakruiter en aangebouwde dienstruimten vallen onder BAG-pand `0453100000023050`. De aanliggende pastorie heeft een eigen BAG-nummer `0453100000023051`.

## Bronnen en maten

- [Open Monumentendag](https://www.openmonumentendag.nl/monument/engelmunduskerk-2/) en [parochie](https://www.parochiefranciscus.net/st-engelmunduskerk/) voor identiteit, bouwgeschiedenis en huidig gebruik. De foto's bij Open Monumentendag tonen de westtoren met geknikte spitsvoet, uurwerk en dubbele galmgaten. De [foto van Michiel1972](https://commons.wikimedia.org/wiki/File:Driehuis,_de_Sint_Engelmundskerk_foto1_2011-06-12_14.37.JPG) toont de koorsluiting en dakruiter vanuit de Driehuizerkerkweg. De frontopname van [Kerkfotografie Nederland](https://kerkfotografie.nl/sint-engelmundus-driehuis/nggallery/thumbnails) toont de geleding van de toren en ingang.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de omtrek en oriëntatie, inclusief de lagere zijbeuken, kapellen, sacristie en uitbouwen. Steunberen en zichtbare dakkapellen zijn ingemeten op de omtrek en de luchtfoto.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. Zestien monsters rond de kerk liggen tussen +4,61 en +5,65 m NAP, mediaan +4,86 m. De modelreferentie is +4,90 m NAP. De nok van het schip en het dwarsschip ligt rond +24,0 m NAP. De lagere zijbeuken lopen af van circa +14,4 naar +12,0 m NAP. De dakruiter komt in het AHN tot circa +32,3 m NAP. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000023050) leverde de vlakhellingen voor schip, koor, dwarsschip en zijbeuken. Bij de hoofdtoren geven de 3DBAG-vlakken een snijpunt rond +38,9 m NAP. De scherpe spits geeft in de gebruikte DSM-cellen weinig bruikbare punten. Met de verhouding tussen de torenbreedte, de torenschacht en de spits op de frontfoto is de leien top op +40,61 m NAP geschat.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. Herkenningspunten zijn de vierkante westtoren met geknikte achtkante spits, de dubbele galmgaten en uurwerken, de spitsboogvormige entree, de dakruiter op de kruising, de dakkapellen, de zijbeuken en het driezijdige koor. Uit de foto's geschat zijn de hoogte en knik van de hoofdspits, de geleding van hoofdtoren en dakruiter, de nissen, het portaal en de dakkapellen. Lagere overgangen bij de sacristie zijn vereenvoudigd. Fijn metaalwerk zoals kruisen, roeden en galmborden is weggelaten voor schaal 1:1000.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-engelmundus-driehuis-nh.mjs`. Het GLB heeft één gesloten node `building:kerk` van 4544 driehoeken. De afmetingen zijn 50,05 × 29,31 m en de Z-grenzen zijn −0,50 tot +35,71 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 50,05 × 29,31 × 36,21 mm met de onderzijde op 0 mm. De geometrie heeft één samenhangende component, genus 0 en geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en met gevel-, zij- en luchtfoto's.

[Controlekaart](http://localhost:3000/kaart/52.44672/4.63604/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.44672/4.63604/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
