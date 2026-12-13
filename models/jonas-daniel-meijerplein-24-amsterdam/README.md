# Joods Museum (Amsterdam)

De twee hoge synagogezalen hebben elk een eigen kap en boogvensters. Een lage glazen verbinding, de achterzalen en de open achtkantige lantaarn maken de verschillende bouwdelen zichtbaar.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012182037`. Het nulpunt is RD (122078.62, 486692.67) op maaiveld (circa NAP 1.213 m). De generator werkt in lokale gevelassen en draait de geometrie 109.24° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 24.18 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De glasverbinding en de daken van de kleinere zalen zijn als gesloten volumes weergegeven. De lantaarn is aan vier zijden geopend. De precieze raamverdeling achter de bomen is geschat. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-jonas-daniel-meijerplein-24-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](jonas-daniel-meijerplein-24-amsterdam.glb), [catalogus en bronlinks](jonas-daniel-meijerplein-24-amsterdam.json) en [printbestand](jonas-daniel-meijerplein-24-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 51,4 × 51,9 × 24,7 mm. De geometrie telt 9456 driehoeken en vormt één gesloten volume met genus 3. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
