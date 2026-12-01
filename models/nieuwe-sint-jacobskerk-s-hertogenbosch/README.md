# Nieuwe Sint-Jacobskerk ('s-Hertogenbosch)

De driebeukige kruisbasiliek aan Jeroen Boschplein 2 is in 1906–1907 gebouwd naar ontwerp van Jos Cuypers en Jan Stuyt. De BAG vermeldt 1905. Sinds 2007 huisvest het gebouw het Jheronimus Bosch Art Center. De kerk is rijksmonument 21616. Het middeleeuwse Groot Tuighuis aan de Bethaniëstraat is een afzonderlijk gebouw. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/21616) · [Erfgoed ’s-Hertogenbosch](https://www.erfgoedshertogenbosch.nl/verhalen/virtuele-tour-jheronimus-bosch-art-center-s-hertogenbosch)

## Plaats en opbouw

De RD-oorsprong ligt op (149821, 411013). De lokale X-as loopt van het portaal naar de hoofdapsis onder −80,141° ten opzichte van RD-oost. In geografische richting is dat zuidzuidoost. Het monumentenregister gebruikt de liturgische oriëntatie en noemt de zijde van het plein daarom de westgevel. Het model vervangt `NL.IMBAG.Pand.0796100000258513`, inclusief de tegen de dwarsbeuk gelegen schuine aanbouw met eigen schilddaken en een lage aansluiting. De aangrenzende gebouwen met een eigen BAG-id blijven in de kaart. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000258513)

De generator assembleert het middenschip, twee lagere zijbeuken, beide dwarsarmen en het koor uit gemeten dakvlakken. Drie ronde apsissen zijn gemodelleerd op hun afzonderlijke BAG-bogen. De vieringtrommel heeft een kegelkap, een ronde lijst en 24 rondboognissen. De campanile heeft een piramidekap, galmtriplets met balkons, wijzerplaten en een ronde uitbouw aan de voet. De pleinzijde heeft een roosvenster met zesdelig reliëf boven het getrapte spitsportaal. De hoge transeptvensters hebben verticale stijlen. De dakkapjes, koortorentjes en twee schoorstenen zitten in hetzelfde gesloten volume. [Pleinzijde](https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_klokketoren_-_%27s-Hertogenbosch_-_20534558_-_RCE.jpg) · [Dwarsbeuk en koor](https://commons.wikimedia.org/wiki/File:Doorkijk_met_zicht_op_zuidgevel_en_oostgevel_-_%27s-Hertogenbosch_-_20534562_-_RCE.jpg) · [Koorapsis](https://commons.wikimedia.org/wiki/File:Overzicht_koor_-_%27s-Hertogenbosch_-_20534560_-_RCE.jpg)

Het gebruikte maaiveld is +5,89 m NAP. De korte nokken van schip, koor en dwarsarmen liggen rond +29,7 m. De viering heeft een dakvoet op +35,50 m en een top op +45,12 m. De campanile heeft een dakvoet op +48,39 m en een top op +56,28 m. De onderbouw loopt 0,58 m onder het plaatsingspeil. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

## Geschat en vereenvoudigd

De precieze opstand en diepte van de vensters, roos, portaal, kloknissen, balkons en dakkapellen zijn uit foto’s benaderd. De oostelijke aanbouw zit deels achter naburige bebouwing. De BAG-contour, gemeten dakvlakken en actuele luchtfoto vormen daar de basis voor de massa en de aansluiting. Het gevelritme is er schematisch weergegeven. De twee schoorstenen zijn bij de voet verbreed tot 0,94 m. De laatste 0,86 m van de breedte van de piramidetop houdt de top printbaar. Fijn hekwerk, tegelpatronen, lamellen, metalen bekroning en beeldhouwwerk zijn op deze schaal samengevat in reliëf of weggelaten. [Schuin aanzicht langs de Bethaniëstraat](https://commons.wikimedia.org/wiki/File:Overzicht_oostgevel_-_%27s-Hertogenbosch_-_20534561_-_RCE.jpg)

## Controle

[Bekijk het monument op de kaart](http://127.0.0.1:3000/kaart/rd/149821.26/411013.33/1:380/1x1/359.94)

De montage vergelijkt vier kijkrichtingen met schuine RCE-foto’s en de 1.746 driehoeken van het oorspronkelijke pand in de webshop. Het nieuwe model maakt de ronde vieringtrommel, apsissen, gevelnissen en galmopeningen leesbaar. De mediane absolute afwijking tegenover geselecteerde AHN-dakpunten varieert van 0,06 tot 0,08 m voor schip, koor, dwarsarmen en kegelkap. Bij de halfronde koorkap is die 0,14 m en bij het vierkante torendak 0,74 m. De torentop ligt 0,08 m boven het hoogste gemeten punt. Het bovenste deel van de torenkap is verbreed voor een herkenbaar, printbaar uiteinde.

Het gesloten model telt 20.968 driehoeken. De STL meet 52,03 × 48,58 × 50,97 mm op 1:1000 en 520,27 × 485,79 × 509,70 mm op 1:100. De vlakcontrole vond op beide schalen en in de GLB geen overhang boven 45° buiten het grondvlak. De V2- en V3-controles op 1:1000 produceren 0 mm³ steun. Op 1:100 produceert V2 eveneens 0 mm³. V3 berekent op die schaal 0,024 mm³ extra bij de aansluiting van een lage apsis op een koortorentje. De generator produceert bij een tweede run byte-identieke GLB, manifest en beide STL’s.

## Reproductie

Voer dit uit vanuit de hoofdmap van `nederprint-landmarks`.

```sh
node scripts/generate-nieuwe-sint-jacobskerk-s-hertogenbosch.mjs
```

Kaartlaag aan en uit vergeleken. Proefexport van 100 × 100 mm op 1:1000 bevat het hele kerkmodel inclusief torentop en de drie apsissen, zonder steunobject voor de kerk. Bambu Studio gaf met nozzle 0,4 mm, lagen van 0,2 mm en steun uit 255 lagen tot 51,0 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/149821.26/411013.33/1:380/1x1/359.94)
