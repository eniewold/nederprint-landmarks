# Nederlands Hervormde Kerk, Loosdrecht

Zaalkerk aan Oud-Loosdrechtsedijk 230, rijksmonument 26225. P.J. Hamer ontwierp de huidige kerk in 1843–1844. Het houten westtorentje werd in 1968 vernieuwd. Het wijkgebouw aan de oostgevel verving in 1928 de halfronde consistorie. De laatste reguliere kerkdienst vond in 2019 plaats. Stichting Lichtbaken beheert het gebouw sinds 2021 en gebruikt het voor culturele activiteiten. De bestaande omtrek en dakcontour op de luchtfoto zijn aangehouden.

## Bronnen en maten

- [BAG-pand 1696100000001306 in 3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000001306) en [BAG bij PDOK](https://www.pdok.nl/introductie/-/article/basisregistratie-adressen-en-gebouwen-ba-1). De huidige pandcontour is circa 354 m² en omvat de kerkzaal, het oostelijke wijkgebouw en drie lage aanbouwen.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&REQUEST=GetCapabilities) en [actuele luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities). AHN op 0,5 m geeft circa +9,3 m NAP voor de kroonlijst, +12,4 m voor de mansardeknik en +14,4 m voor de nok. Het wijkgebouw eindigt op circa +6,3 m en de lage aanbouwen op +3,4 à +3,5 m. De hoogste rastertreffer bij de spits is +24,21 m NAP. De omliggende grondmonsters liggen aan het plein en direct naast het pand. Voor het lokale model is +0,40 m NAP als maaiveldreferentie gebruikt.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/26225), [RCE-beschrijving en foto uit het zuidoosten](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/26225), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0048.php), [foto's van de west- en zuidgevel](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Oud-Loosdrecht) en [begraafplaatsfoto met deel van de noordgevel](https://www.begraafplaatsoudloosdrecht.nl/). De bronnen tonen vijf spitsboogtraveeën, rechte kroonlijsten, de halfcirkelvormige bekroning boven het westportaal en het slanke torentje met omloop.
- [Aankoopbericht van Stichting Lichtbaken](https://lichtbaken-loosdrecht.nl/voormalige-nh-kerk-aangekocht/) en [huidig gebruik en toekomstplannen](https://lichtbaken-loosdrecht.nl/steun-het-lichtbaken-en-doneer/).

## Model en print

De zaal is opgebouwd uit afzonderlijke wand- en dakvlakken. Per langsgevel verbinden twee hellingen de kroonlijst, mansardeknik en nok. Een oostelijk schild, de ronde westelijke bekroning, wijkgebouw, lage aanbouwen, dakruiter, schoorsteen en pilasters zijn afzonderlijke bouwdelen.

De exacte dak- en gevelranden, raam- en deurmaten, het profiel van de oostelijke topgevel, de houten torengeledingen en het spitsuiteinde zijn geschat uit foto's en hoogteprofielen. De maatvoering van de noordelijke geveldetails steunt deels op de beter zichtbare zuidgevel. De omloop is als een massieve lijst vereenvoudigd. Hekwerk, losse wijzerplaat, roeden en windvaan zijn op 1:1000 weggelaten.

In vier schuine aanzichten vergeleken met de PDOK 3D Basisvoorziening en foto's. Het dak en oostelijk wijkgebouw sluiten aan bij de gemeten massa. De torenspits, ronde westelijke bekroning, raamtraveeën en de onafhankelijke lage volumes zijn herkenbaar in de vergelijking. De noordelijke referentiefoto toont een deel van de gevel.

De GLB bevat één massieve, gesloten node `building:kerk`. De 1:1000-STL is 30,32 × 14,58 × 25,04 mm, met een vlakke bodem op z=0. Het model heeft 1.838 driehoeken en geen neerwaartse vlakken steiler dan 45° buiten de printbodem.

- Generator: `node scripts/generate-nederlands-hervormde-kerk-loosdrecht.mjs`.
- [Controlekaart](http://localhost:3000/kaart/52.20724/5.07649/200/1x1/0).

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.20724/5.07649/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
