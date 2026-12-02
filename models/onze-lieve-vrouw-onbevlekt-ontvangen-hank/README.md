# Onze-Lieve-Vrouw Onbevlekt Ontvangen · Hank

De driebeukige neogotische kruisbasiliek aan Kerkstraat 15 is in 1912–1915 gebouwd naar ontwerp van J. van Groenendael. Na oorlogsschade werd het kerkgebouw in 1948 hersteld. De huidige toren is in 1957–1958 gebouwd onder leiding van J. de Jong. De kerk is een gemeentelijk monument. De actuele BAG-contour van pand `0870100000039635` omvat het volledige bouwvolume, inclusief de hoofdtoren, zijkapellen en de lage aanbouwen. De losstaande gebouwen bij het kerkhof houden hun eigen BAG-volume.

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 120970 / 416347 |
| Oriëntatie | Lokale +X wijst naar de hoofdtoren, 59,14° met de klok mee vanaf RD-oost |
| Buitenwerks | Circa 49 × 31 m |
| Maaiveld rond de kerk | Geldige AHN-grondmonsters circa 0,89–1,99 m NAP |
| Referentievlak en terrein-offset | 1,75 m NAP en −0,70 m terrein-offset om aan te sluiten bij het aflopende terrein |
| Hoofdnok | Circa 19,7 m NAP |
| Vieringtoren | Hoogste AHN-cel 24,40 m NAP, modeltop inclusief bekroning 25,39 m NAP |
| Gemetselde hoofdtoren | Bovenzijde circa 37,56 m NAP, hoektorentjes circa 39,86 m NAP |
| Hoofdtoren met spits | 60 m boven referentievlak volgens de parochie. Hoogste AHN-cel is 56,93 m NAP |

De kerk is opgebouwd uit afzonderlijke vlakbegrensde bouwdelen. De dakvlakken van het schip, het dwarsschip, de meerzijdige koorsluiting en de lessenaarsdaken volgen het AHN-DSM op 0,5 m en LoD2.2. Laagbouw is onderscheiden in de sacristie, het platte bouwdeel, het kleine traptorentje en de kapellen met schilddaken die naast de hoofdtoren staan. Bij de bovenbouw van de toren zijn de vier hoektorentjes, de afzonderlijke lantaarn op de viering en de achthoekige naald met uivormige bekroning opgenomen.

Uit foto's zijn het verloop van de bovenste spits, de knop, de vieringtoren, het portaal, het klokreliëf, de smalle venster- en galmopeningen en de steunberen ingeschat. De laatste meters van de toren worden niet door het AHN bemonsterd. De galmgaten en kerkvensters zijn ondiepe nissen geworden. De vieringtoren is massief wegens de kleine maat. Het maaswerk, het open metaalwerk, de windhaan, de decoratieve speklagen en kleine aansluitdetails zijn vereenvoudigd of weggelaten. De naastgelegen panden 0870100000026003 en 0870100000040032 hebben eigen BAG-contouren en blijven los op de kaart zichtbaar.

## Genereren en controleren

```sh
node scripts/generate-onze-lieve-vrouw-onbevlekt-ontvangen-hank.mjs
```

De GLB gebruikt meters. De STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. De vier aanzichten vergelijken het model met de PDOK-reconstructie en met gevel-, toren- en luchtfoto's.

Controleer op de kaart de zestig meter hoge toren met uivormige bekroning en vier hoektorentjes, de vieringtoren en de lage aangebouwde volumes aan weerszijden van de kerk. [Controlekaart](http://localhost:3000/kaart/51.73479/4.89455/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0870100000039635](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0870100000039635)
- Hoogtes en dakgrenzen. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Adres, monumentstatus, bouwhistorie, zestig meter hoge toren en twee buitenfoto's. [Gemeente Altena, Kerkenpaspoort p. 36](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=36), [Sint Elisabethparochie](https://www.sintelisabethparochie.nl/parochie/kernen/kern-hank/)
- Schuine gevel- en torenfoto's. [Beeldbank Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_Onbevlekt_Ontvangenkerk_(Hank))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.73479/4.89455/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3538 driehoeken zonder steungroepen.
