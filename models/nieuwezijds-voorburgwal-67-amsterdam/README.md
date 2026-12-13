# Voormalige drukkerij De Tijd (Amsterdam)

De acht vensterassen, de erker, de entree rechts en de hoge geveltop markeren de krantengevel. De drukkerij heeft lange vensterstroken en een open lichthof.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012168268`. Het nulpunt is RD (121356.73, 487624.12) op maaiveld (circa NAP 0.909 m). De generator werkt in lokale gevelassen en draait de geometrie -133° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 22.94 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

Het binnenhof blijft tot onderaan open. De tegeltableaus en het beeldhouwwerk boven de poort zijn weggelaten. De galerij van de drukkerij en haar raamstroken zijn vereenvoudigd. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-nieuwezijds-voorburgwal-67-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](nieuwezijds-voorburgwal-67-amsterdam.glb), [catalogus en bronlinks](nieuwezijds-voorburgwal-67-amsterdam.json) en [printbestand](nieuwezijds-voorburgwal-67-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 55,3 × 31,1 × 23,5 mm. De geometrie telt 5908 driehoeken en vormt één gesloten volume met genus 1. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
