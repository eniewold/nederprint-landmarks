# Sint-Jan-Evangelistkerk · Elshout

De Sint-Jan-Evangelistkerk aan de Kerkstraat 37 is een neogotische kruiskerk naar ontwerp van H.J. van Tulder. De kerk is gebouwd in 1878–1879. De spits is herbouwd na de storm van april 1973. BAG-pand `0797100000003757` bevat de kerk met haar aangebouwde entree, sacristie en bergruimte. De contour en het daarin gelegen PDOK-adrespunt bevestigen de identificatie. Het BAG-pand vermeldt 1899 als bouwjaar. Dat jaartal hoort volgens de bouwhistorie bij de later gebouwde pastorie op nummer 35. De pastorie, het kerkhof en de Mariakapel staan buiten de modelcontour.

## Metingen en reconstructie

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 137662,764 / 412482,223 |
| Oriëntatie | Lokale +X is 5,99° noord van RD-oost, +Y wijst naar de ingang |
| Kerkcontour | Circa 22 × 42 m inclusief uitstekende steunberen |
| Maaiveld | AHN-grondmonsters 1,96–2,28 m NAP, mediaan 2,19 m NAP |
| Aansluiting op terrein | −0,15 m |
| Voorhal en zijbeuken | Daken circa 5,2 respectievelijk 10,2–13,3 m NAP |
| Hoofdnok | 24,72 m NAP, dwarsnok 24,84 m NAP |
| Lage aanbouwen aan het koor | Dakranden circa 8,6 m NAP, uitbouwkapjes circa 12,2 m NAP |
| Toren | Spitsvoet circa 32 m NAP, modeltop 48 m boven maaiveld |

De contouren en snijlijnen van de hoofdvolumes volgen 3DBAG LoD0, LoD2.2 en AHN DSM/DTM (0,5 m). Het model volgt de twee lage zijbeuken, de dwarskap, het meerzijdige koor, de nieuwe naaldspits en de tegen het koor aangebouwde lage vertrekken. De achtkantige spits is afgeleid uit de laagste circa 3,5 m die AHN daadwerkelijk treft en uit het silhouet op de schuine RCE-foto’s. De 48 m uit de hoofdtekst van de lokale bouwhistorische beschrijving sluit aan op de gemeten voet, beschreven spitslengte van ongeveer 18 m en het fotoverhoudingsprofiel. Het bijschrift noemt 55 m, waarvoor de beschikbare brondata geen aansluiting geven.

De hoogte en plaats van de smeedstalen dakruiter, de kleine dakkapel, de puntgevels, het ingangportaal, steunberen, de spitsboogvensters en de wijzerplaat zijn waar nodig uit foto’s ingeschat. Deze details zijn vertaald naar ondiep reliëf met schuine bovenvlakken. Het maaswerk, het open smeedwerk en de losse haan zijn op deze schaal samengevat in de massieve dak- en spitscontour. De kleine sacristiekapjes zijn vereenvoudigd tot gehelde volumes. Het venster op het westelijke schuine koorvlak is bij de printvereenvoudiging vervallen.

## Genereren en controleren

```sh
node scripts/generate-sint-jan-evangelistkerk-elshout.mjs
```

De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator verlangt één gesloten verbonden volume met genus nul en controleert op neerwaartse vlakken die steun nodig hebben. In de schuine controleaanzichten zijn de in PDOK afgeknotte toren en ontbrekende detaillering vergeleken met GLB en foto’s. Controleer op de kaart de noordelijke torenspits, de zuidelijke koorsluiting en de aansluiting van de lage aanbouwen aan weerszijden van het koor. [Controlekaart](http://localhost:3000/kaart/51.70069/5.13643/200/1x1/0)

Op de 3D-controlekaart zijn de naaldspits, de koorsluiting en de lage aanbouwen aan weerszijden van het koor zichtbaar. De 200 × 200 mm preview op 1:1000 bevat het hele model. Beide exports hebben dezelfde gebouwmesh en nul steungroepen.

## Bronnen

- BAG-contour en dakvlakken. [3DBAG 0797100000003757](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000003757)
- Terrein, dak- en torenprofiel. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Adres, monumentstatus en bouwgeschiedenis. [Comité Heusden](https://www.openmonumentendag.nl/monument/rk-sint-jan-evangelist/), [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-kerk-van-st-jan-evangelist-in-elshout), [RCE, Pastorie Kerkstraat 35](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/517347)
- Profiel en details. [Bouwhistorische beschrijving en foto’s uit 2025](https://heusden.nieuws.nl/monumenten-heusden/monumenten-in-heusden-het-kerkgebouw-sint-johannes-evangelist-te-elshout), [RCE-foto 20347393](https://commons.wikimedia.org/wiki/File:Overzicht_met_zuidoostgevel_-_Elshout_-_20347393_-_RCE.jpg), [RCE-foto 20379700](https://commons.wikimedia.org/wiki/File:Overzicht_van_de_noord-oostgevel_-_Elshout_-_20379700_-_RCE.jpg), [Voorgevel in 2025](https://commons.wikimedia.org/wiki/File:2025_Sint-Jan_de_Evangelisttsjerke_(Elshout).jpg)
