import { box, hull, rect, ring3, prism, union, writeLandmark } from "./efteling-kit.mjs";

// Maten in meters, +X langs de gevel naar rechts en +Y naar het binnenterrein.
const base = -.55;
const parts = [], cuts = [];
const block = (x,y,w,d,h,z=base) => parts.push(box(x,y,z,x+w,y+d,h));
function niche(x,y,z,w,h,depth=.34,side=1) {
  // Aflopende bovendorpel, zodat een venster geen vlakke brug nodig heeft.
  cuts.push(hull([-.15,depth].flatMap(d=>[-.5,.5].flatMap(s=>[
    [x+w*s,y+side*d,z],[x+w*s,y+side*d,z+h-1.28*d]
  ]))));
}
function moulding(x,y,w,bottom,top,reach) {
  parts.push(hull([
    ...ring3(rect(x,y+.04,x+w,y+.62),bottom),
    ...ring3(rect(x,y-reach,x+w,y+.62),top-.22),
    ...ring3(rect(x,y-reach,x+w,y+.62),top)
  ]));
}

// De voorgevel staat op de lange rooilijn. Het korte uitsteeksel rechts
// in de BAG is het bordes met de souterraindeur eronder.
const slug="herengracht-252-amsterdam";
const width=8.565;
block(0,0,width,14.31,13.69);
block(0,0,width,4.12,17.92,13.31);
parts.push(hull([...ring3(rect(0,3.98,width,14.31),13.58),...ring3(rect(2.62,3.98,6.12,14.31),17.84)]));
block(.20,1.67,.96,1.23,19.26,17.50);

// De patio is aan de rechterkant begrensd door een hoge verbindingsgang.
// Aan de overzijde staat het achterhuis, met een dwarskap en een lagere
// terugliggende vleugel aan het binnenterrein.
block(0,14.17,width,4.55,2.02);
block(0,14.24,1.26,4.34,6.71);
block(4.66,14.28,width-4.66,8.86,12.82);
block(0,18.48,4.74,4.37,11.56);
block(0,22.26,width,8.867,12.12);
parts.push(hull([
  ...ring3(rect(0,22.26,width,31.127),11.98),
  [0,31.127,13.54],[width,31.127,13.54],
  ...ring3(rect(0,26.26,width,28.22),18.02)
]));
block(.1,26.62,1.05,1.23,19.33,16.76);
block(3.21,29.3,1.78,1.21,16.78,13.47);

// Het lage dek onder de achtertuin hoort bij dezelfde BAG-contour.
// De lichtstrook tussen achtergevel en dek blijft verdiept.
block(0,31.02,width,3.70,.53);
cuts.push(prism([[1.965,34.322],[4.73,34.322],[4.73,31.127],[1.804,31.127],
  [1.804,32.091],[2.906,32.091],[2.906,33.54],[1.965,33.54]],-1,1.05));
block(0,34.41,width,19.716,2.10);
block(7.43,31.42,1.135,4.28,3.69);
for (const x of [1.32,4.16,6.99]) {
  for (const z of [2.26,5.88,9.69]) niche(x,31.127,z,1.5,2.64,.35,-1);
  if(x<6) for (const z of [3.3,7.2,10.45]) niche(x,14.31,z,1.32,2.26,.33,-1);
}

// Drie assen met afnemende vensterhoogte. Onder de kroonlijst zit een
// wapensteen, met een korte verdikte aanzet voor het hijswerk erboven.
for (const [j,x] of [1.54,4.23,6.93].entries()) {
  if (j===0) niche(x,0,.24,1.36,1.82);
  niche(x,0,j===2?2.16:2.73,1.43,j===2?4.21:3.64,j===2?.51:.38);
  niche(x,0,7.32,1.47,2.99);
  niche(x,0,11.27,1.45,2.20);
  niche(x,0,14.27,1.43,1.62);
}
moulding(.01,0,5.51,1.86,2.58,.26);
moulding(.01,0,width-.02,16.04,16.94,.34);
moulding(.01,0,width-.02,16.63,17.93,.62);
for(const x of [.21,2.83,5.12,7.73]) moulding(x,0,.62,15.77,17.39,.69);
moulding(3.42,0,1.68,15.59,17.87,.79);
block(3.71,-.25,1.1,1.18,18.66,17.65);
niche(4.26,-.79,16.75,1,1.02,.27);

// Dwars geplaatste stoep. Alleen de treden op dit perceel.
block(5.43,-1.20,3.135,1.49,2.18);
niche(6.96,-1.20,.12,1.47,1.78,.42);
for(let i=0;i<5;i++) block(2.96+i*.5,-1.30,2.59-i*.5,1.37,.43*(i+1));
const catalog={
  name:"Herengracht 252",origin:[120914.32,487210.39],xAxis:[.06604656,.99781654],
  groundHeight:44.078,groundOffsetMetres:0,
  groundSamplePoints:[[2.71,-1.359],[1.352,-1.355],[4.067,-1.363],[2.707,-2.408]],
  replacesBuildings:["NL.IMBAG.Pand.0363100012176863"],
  description:"Drieassig grachtenhuis met stoep, souterrain, geprofileerde kroonlijst en wapensteen. Achter het voorhuis liggen de lichtplaats, de verbindingsgang en het achterhuis met dwarskap. Het lage dek onder de tuin volgt de achterste BAG-grens.",
  realWorld:{groundNapM:1.088,frontWidthM:8.565,depthM:55.33,roofHeightM:17.92,rearRoofHeightM:18.02},
  sources:[
    "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=120859,487209,120918,487224&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand/items?bbox=120859,487209,120918,487224&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012176863",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "Gemeente Amsterdam, panoramabeelden 2023 en 2025, open data CC0",
    "https://t1.data.amsterdam.nl/panorama/2023/02/27/TMX7316010203-002984/pano_0013_000081/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01657/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01656/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01658/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01659/equirectangular/panorama_4000.jpg",
  ]
};
const building = union(parts).subtract(union(cuts)).asOriginal().simplify(.001);
if (building.status()!=="NoError" || building.decompose().length!==1)
  throw new Error("Niet één gesloten gebouw");
await writeLandmark({
  slug, base, nodes: [[`building:${catalog.name}`,building]], catalog,
});
