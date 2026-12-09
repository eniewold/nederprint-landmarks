# De Kandelaar (Arnhem)

Kerkelijk centrum aan Den Haagweg 1 in Elderveld. Architectenbureau Rotshuizen ontwierp het gebouw met meerdere zalen rond een centrale ruimte. Het werd op 21 december 1975 in gebruik genomen. De officiële overdracht volgde op 18 mei 1976. BAG geeft 1975. Het kerkelijk centrum werd in 2009 uitgebreid en na de overdracht aan Evangeliegemeente De Deur in 2020–2021 gerenoveerd.

## Model en plaatsing

- De RD-oorsprong ligt op `[187620, 440980]` (EPSG:28992). De lokale X-as volgt de lange gevels 9,74° zuidelijk van oost. Het referentiemaaiveld ligt op NAP +8,98 m.
- Het model vervangt `NL.IMBAG.Pand.0202100000258953`. De modelvoet overlapt 843,84 van 843,90 m² van de BAG-contour (99,99%).
- De lagere westelijke nevenzalen en toegang liggen onder een vlak dak op NAP +12,51 m. De grotere zaal en de oostvleugel hebben een vlak dak op NAP +14,06 m. De sprong tussen de dakniveaus is afgeleid uit de 3D BAG en gecontroleerd tegen het AHN.
- Geschat zijn de afmetingen en posities van de deur- en vensternissen, de indeling van de beglazing aan de toegang en enkele installaties en lichtkoepels op het dak. De beschikbare foto dekt de schuine aanblik vanaf de straat. De huidige publicatie over de renovatie toont slechts een deel van de buitengevel. De positie en maat van minder goed zichtbare openingen zijn daarom indicatief.
- Kleine ventilatiepijpen, kozijnroeden en gevelbelettering zijn vanwege de schaal weggelaten. De lichte strook voor de zuidgevel ligt in het AHN op maaiveldhoogte en is onderdeel van de bestrating.

## Controle

Vier schuine aanzichten van model en automatische 3D BAG-reconstructie zijn vergeleken met de PDOK-luchtfoto, de RCE-foto en de beschikbare foto van de huidige gebruiker. De westzijden tonen de geleding van de nevenzalen en de terugliggende toegang. Aan de oostzijden zijn de hogere kerkzaal, de dakinstallaties en de venster- en deurnissen zichtbaar.

Het GLB bevat één gesloten gebouwvolume. Het binaire STL meet 46,4 × 23,0 × 6,6 mm op 1:1000 en heeft 474 driehoeken. Iedere rand hoort bij twee vlakken. Er zijn geen driehoeken met oppervlak nul en de controle op onondersteunde 45°-vlakken geeft geen vlakken groter dan 0,02 m² op ware grootte.

Genereren met `node scripts/generate-de-kandelaar-arnhem.mjs`.

[Controlekaart](http://localhost:3000/kaart/51.95629322/5.86175285/300/1:1/0)

## Bronnen

- [Protestantse Gemeente Arnhem-Zuid, ingebruikname](https://www.pgarnhem-zuid.nl/ingebruikname/) en [uitbreiding in 2009](https://www.pgarnhem-zuid.nl/gedachtenisplek-2/)
- [Rijksdienst voor het Cultureel Erfgoed, Post 65 gebedshuizen, foto 17](https://www.toekomstreligieuserfgoed.nl/site/binaries/site-content/collections/documents/2020/06/22/post-64-gebedshuizen/post%2B65%2Bgebedshuizen%2Bbrochure.pdf#page=51)
- [Open huis na renovatie](https://www.inschuytgraaf.nl/evenementen/open-huis-evangeliegemeente-de-deur-arnhem/) en [huidige gebruiker Evangeliegemeente De Deur](https://www.dedeurarnhem.nl/)
- [OpenStreetMap](https://www.openstreetmap.org/way/267078383)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000258953), [AHN](https://www.ahn.nl/ahn-viewer) en [actuele PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

