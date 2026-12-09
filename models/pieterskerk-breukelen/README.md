# Pieterskerk (Breukelen)

Laatgotische kruiskerk aan Straatweg 59 met een veelhoekig gesloten koor, twee dwarsarmen, een westtoren met naaldspits en verschillende kapellen en aanbouwen. Het koor, de transepten en een deel van het schip dateren uit de 15e eeuw. Na het instorten van de oude toren in 1702 is het schip naar het westen verlengd en in 1705 de huidige toren gebouwd. De grafkapel Gunterstein uit 1717 heeft een achthoekig grondplan en een gebogen leien dak. BAG en OpenStreetMap geven 1930 als bouwjaar.

## Model en plaatsing

- De RD-oorsprong ligt op `[128601, 464916]` (EPSG:28992). De lokale X-as volgt de nok 6,54° noordelijk van oost, van de toren naar het koor. Het referentiemaaiveld ligt op NAP +1,17 m.
- Kerk, kapellen en toren vervangen `NL.IMBAG.Pand.0311100000005695`. De modelvoet overlapt 728,29 van 728,70 m² van de BAG-contour (99,94%).
- De hoofdnok ligt op ongeveer NAP +18,24 m, de dwarsnokken rond NAP +18,68 m. Schip, koor, beide dwarsarmen, kapellen en consistorie hebben eigen doorlopende dakvlakken. De hoogste AHN-meting op de spits is NAP +46,05 m.
- Geschat uit foto's en hoogtegegevens zijn de overgang van de torenschacht naar de naaldspits en de top van het leien dak (NAP +45,75 m), het profiel van de gebogen kapelkap, de hoogte en afwerking van de kooringang, de maten van vensternissen, galmgaten, wijzerplaten en steunberen en de precieze overgang van de lage aanbouwen naar het hoofdvolume.
- De fijnste profilering, het maaswerk, de cijfers en wijzers, het torenkruis en de windvaan zijn vanwege de schaal weggelaten. Vensters, wijzerplaten en galmgaten zijn als blinde nissen uitgevoerd.

## Controle

Vier schuine aanzichten van model en automatische 3D BAG-reconstructie zijn vergeleken met de luchtfoto en de beschikbare bronfoto's. De westzijden tonen de naaldspits en torenopeningen, de zuidwestzijde de gebogen kap van Gunterstein, en de oostzijden tonen het koorportaal, de nissen en de zijaanbouwen. De kerkenvisie toont het koor vanaf de straathoek en de kerk van voren. De restauratiefoto toont de bovenste torengeleding.

Het GLB bevat één gesloten gebouwvolume. Het binaire STL meet 51,2 × 22,5 × 45,1 mm op 1:1000 en heeft 2.164 driehoeken. Iedere rand hoort bij twee vlakken. Er zijn geen driehoeken met oppervlak nul en de controle op onondersteunde 45°-vlakken geeft geen vlakken groter dan 0,02 m² op ware grootte.

Genereren met `node scripts/generate-pieterskerk-breukelen.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.17176009/5.00129726/300/1:1/0)

## Bronnen

- [Rijksmonument 10609](https://monumentenregister.cultureelerfgoed.nl/monumenten/10609)
- [Kerkenvisie Stichtse Vecht, beschrijving en foto's](https://www.stichtsevecht.nl/fileadmin/stichtsevecht_website/Over_de_gemeente/Gemeentelijke_organisatie/Ambities/Kerkenvisie_Stichtse_Vecht.pdf#page=56)
- [Pieterskerk Breukelen, bouwgeschiedenis en maten](https://www.pieterskerk.info/gebouwhuur-orgel/)
- [Vrienden van de Pieterskerk, wijzerplaten en torenfoto](https://vriendenvandepieterskerk.nl/nieuwe-wijzerplaten-op-de-pieterskerk/)
- [OpenStreetMap](https://www.openstreetmap.org/way/285244028)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0311100000005695), [AHN](https://www.ahn.nl/ahn-viewer) en [actuele PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

