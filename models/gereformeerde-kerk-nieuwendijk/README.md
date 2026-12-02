# Gereformeerde Kerk (Nieuwendijk)

De kerk aan Kerkweg 3 werd in 1878 gebouwd voor de Christelijke Afgescheiden Gemeente. In 1909 werd de zaalkerk uitgebreid tot kruiskerk. De dijkgevel en de open torenbekroning kregen bij de verbouwing van 1964 hun huidige vorm. Na verwijdering voor herstel in februari 2025 is de metalen torenbekroning in december 2025 teruggeplaatst. Het gebouw is in gebruik bij de plaatselijke Protestantse Kerk in Nederland.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (122854, 420298). De lokale X-as loopt van de lage achterzijde naar de dijkgevel aan de Kerkweg, 46,43° tegen de klok in vanaf RD-oost.
- De binaire STL meet 34,34 × 39,20 × 27,78 mm op schaal 1:1000.

De kerk en de aangebouwde zalen van De Hoeksteen vallen binnen BAG-pand `0870100000133251`. Aanpalende woningen vallen binnen eigen pandcontouren. De hoogte van de achterzijde is bepalend voor de plaatsing. Zes grondmonsters aan die zijde geven NAP +0,004 tot +0,21 m, terwijl de straat bij de ingang ongeveer op +3,4 m ligt. Het model heeft een lokale referentie van NAP +0,10 m, een vlakke voet 0,55 m daaronder en een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-gereformeerde-kerk-nieuwendijk.mjs`.

## Bouwvorm en maten

Het zadeldak van het schip kruist de afgeschuinde dwarskappen. De platte vleugels van De Hoeksteen sluiten aan op de lage dakranden. Aan de Kerkweg heeft de gevel hoge vensters aan weerszijden van het portaal en een smalle, doorlopende toren met vier kleine vierkante nissen. Boven het betonnen frame staat een vereenvoudigde weergave van de gerestaureerde klokkenkooi en kroon.

De BAG-contour beslaat 972,88 m². De schuine en platte dakvlakken zijn uit de LoD2.2-vlakken en de actuele PDOK-luchtfoto afgeleid. De nok van het schip ligt rond NAP +17,7 m. Het bovenste betonkader reikt rond +22,35 m en de AHN-cel bij het hoogste punt staat op +27,33 m. De vorm van het torenornament is afgeleid uit de foto's na de restauratie en vereenvoudigd tot een gesloten, verdikt volume met nissen en kroon. De profielen van het portaal, vensternissen en aansluitingen van lage daken zijn deels geschat. Fijn smeedwerk, losse vissenfiguur, kruis en gevelornamenten zijn op deze schaal in het profiel samengevat of weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 1262 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Kerkenpaspoort gemeente Altena](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=13) en [Gereformeerde Kerk Nieuwendijk](https://gknieuwendijk.nl/) voor bouwgeschiedenis en gebruik.
- [Kerkelijke nieuwsbrief van 30 november 2025](https://gknieuwendijk.nl/wp-content/uploads/2025/11/Nieuwsbrief-30-november-2025-WV.pdf#page=2) en [foto van de gerestaureerde toren in Het Kontakt](https://www.hetkontakt.nl/altena/nieuws/447085/kerkelijke-gemeente-in-nieuwendijk-viert-terugplaatsing-torenspits-het-zijn-maar-stenen-maar-de-symboliek-is-belangrijk) voor de terugplaatsing en huidige toren.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0870100000133251), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de contour, oriëntatie en hoogten.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.77045/4.92148/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1262 driehoeken zonder steungroepen.
