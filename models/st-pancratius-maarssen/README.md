# St Pancratius (Maarssen)

De huidige Dorpskerk aan Kerkweg 19 is een vroeg-zestiende-eeuwse kruiskerk met een oudere romaanse westtoren. De kerk en toren hebben aparte rijksmonumentnummers, 26381 en 26382, en vallen binnen één BAG-pand. Tegen het zuidelijke schip staat de grafkapel van de familie Huydecoper.

## Bestanden en plaatsing

- De GLB bevat het volledige gebouw als één onderdeel met node `building:kerk`. De JSON legt het RD-anker [131424, 461162] vast, met de lengteas 2,62° linksom vanaf RD-oost en BAG-pand `NL.IMBAG.Pand.0333100000018737` van 608,89 m².
- Het AHN-maaiveld rond de kerk ligt op circa +1,94 m NAP. De grondpunten in de JSON liggen rond de contour. De modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL is een gesloten geheel van 43,3 × 25,1 × 25,2 mm op 1:1000. Genereer de bestanden opnieuw met `node scripts/generate-st-pancratius-maarssen.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- Schip, beide transepten, het veelzijdige koor, de lagere westelijke zijdaken, de grafkapel, de sacristie en de platte aanbouwen volgen afzonderlijke draagvolumes en dakvlakken. De nok van schip en kruising ligt op ongeveer +16,4 à +16,5 m NAP. De kroonlijst van de toren ligt rond +17,1 m NAP.
- De hoogste AHN-terugkaatsing staat op +26,03 m NAP. De vier schuine spitsvlakken komen samen op +26,45 m NAP, geëxtrapoleerd uit de hoogste dakmetingen en het beeld van de spits op foto’s. Het metalen topwerk vervalt op deze schaal.
- De vormen van de steunberen, de ondiepe galmgaten en de spitsboogvensters volgen de schuine foto’s. Hun dieptes, de lage aansluitingen tussen aanbouwen en de portaalprofilering zijn benaderd. Tracering, metselwerkdetail, gootprofielen en kerkhofelementen vervallen op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast overeenkomstige gevelbeelden gelegd. De controle toont het doorlopende kruis van de hoge daken, de lage grafkapel en noordelijke sacristie, het veelzijdige koor en de volledige torenspits. De PDOK-reconstructie heeft boven de torenkroon slechts een vereenvoudigd dakfragment. De generator gaf `NoError`, één verbonden volume, genus 0 en 1.706 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand delen precies twee niet-gedegenereerde driehoeken elke rand.

[Controle op de kaart](http://localhost:3000/kaart/52.13815/5.04283/200/1x1/0)

## Bronnen

- [Rijksmonument 26381 — kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/26381) en [rijksmonument 26382 — toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/26382)
- [Ichthus-gemeente over de Dorpskerk](https://www.ichthus-gemeente.nl/gebouwen/dorpskerk/)
- [Schuine gevelbeelden en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Kruiskerk,_Maarssen)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0333100000018737) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
