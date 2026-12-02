# Johannes de Doperkerk (Lage Zwaluwe)

De voormalige rooms-katholieke kerk aan Plantsoen 4 is een gemeentelijk monument. Nadat de voorganger in november 1944 was verwoest, bouwde de parochie de huidige kerk in 1951–1952 naar ontwerp van H.W. Valk. De parochie verkocht het pand in 2024. Sinds 2026 organiseert Stichting Okmooy er culturele activiteiten.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (108163, 413132). De lokale X-as loopt van het koor naar de westtoren, 173,11° met de klok mee vanaf RD-oost.
- De binaire STL meet 46,16 × 33,36 × 33,48 mm op schaal 1:1000.

De kerk met haar bouwkundig verbonden lage aanbouwen vervangt BAG-pand `1719100000018287`. Plantsoen 2 met de pastorie en voormalige schuurkerk heeft een aparte contour. Acht grondmonsters liggen rondom de kerk. Hun AHN-terreinwaarden liggen tussen NAP +0,52 en +1,29 m. Het model hanteert NAP +0,55 m als nulpunt en een vlakke voet op NAP 0,00 m. De catalogus gebruikt een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-johannes-de-doperkerk-lage-zwaluwe.mjs`.

## Bouwvorm en maten

De pseudobasilicale kruiskerk heeft een brede vierkante westtoren met vier geledingen, drie galmgaten per zijde, een ingesnoerde spits en een bolbekroning. Getuite dwarsgevels, rondboogvensters, steunberen en lagere zadeldaken en lessenaarsdaken onderscheiden de zijbeuken en aanbouwen. Het model bevat ook de kleine afgeronde torenaanbouw.

De BAG-contour beslaat 984,38 m². De hoofdkappen van schip, koor en dwarsarmen zijn uit de LoD2.2-dakvlakken en de luchtfoto afgeleid. De koornok ligt rond NAP +14,67 m en de dwarsnok rond +13,25 m. De torenkapvoet ligt rond +22,2 m. AHN levert rond de spits meerdere metingen boven de afgeknotte LoD2.2-toren. Het model gebruikt +33,48 m als spitspeil. De knik in de torenspits, de bolvorm, tuiten, steunberen, dieptes en boogvormen van de vensters en de aansluitingen van de kleine daken zijn uit foto's en hoogtebeelden geschat. Glasroeden, uurwerkdetail en windvaan zijn weggelaten vanwege schaal 1:1000.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 3264 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Gemeentelijk monument](https://www.monumenten.nl/monument/g-1001701300), [bouwgeschiedenis door de parochie](https://www.immanuel-parochie.eu/immanuelparochie/cluster-oost/historie/historie-lage-zwaluwe/) en [monumentenbeschrijving](https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0098.php) voor de identiteit en oorspronkelijke bouwvorm.
- [Verkoop door de parochie](https://www.immanuel-parochie.eu/kerkgebouw-lage-zwaluwe-verkocht/) en [Cultuureducatie Amerstreek](https://cultuureducatieamerstreek.nl/1719/expositie-relicsbuilding-rituals) voor het nieuwe gebruik.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000018287), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contour, oriëntatie en hoogtes.
- [Gevelbeelden op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Lage_Zwaluwe)) en [straatbeeld van Flip Veldmans](https://kerk-en-orgel.nl/record.php?action=display&id=4203) voor de spits, gevelgeleding en bouwdetails.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.70500/4.70959/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3264 driehoeken zonder steungroepen.
