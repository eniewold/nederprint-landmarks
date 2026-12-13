# Voormalig Telegraafgebouw (Amsterdam)

De drukkerij krijgt een eigen plint. Brede glasvelden liggen tussen betonnen stijlen. Het lange daklicht, de terugliggende bovenbouw en de smalle toren met spits volgen het hoogtebeeld.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012253832`. Het nulpunt is RD (121224.22, 487200.81) op maaiveld (circa NAP 0.688 m). De generator werkt in lokale gevelassen en draait de geometrie -90° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 61.89 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De hoektoren heeft een gesloten schacht. De mast is verbreed en de glasbouwstenen en fijne raamstijlen zijn samengevoegd tot grotere vakken. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-nieuwezijds-voorburgwal-223225-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](nieuwezijds-voorburgwal-223225-amsterdam.glb), [catalogus en bronlinks](nieuwezijds-voorburgwal-223225-amsterdam.json) en [printbestand](nieuwezijds-voorburgwal-223225-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 48,1 × 55,3 × 62,4 mm. De geometrie telt 9790 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
