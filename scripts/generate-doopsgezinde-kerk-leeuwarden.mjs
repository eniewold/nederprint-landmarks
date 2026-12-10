import { ccw, CrossSection, hull, Manifold, prism, rect, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.183;
const topNap = 15.772;
const z = (nap) => nap - groundHeight;

// BAG-contour met de X-as evenwijdig aan de hoofdgeleding van het dak.
const footprint = [
  [3.3602,-12.9585], [11.879,-12.9987], [11.8388,-13.5039], [14.6547,-13.6793],
  [14.6577,-13.0165], [14.6883,-4.9274], [12.8691,-4.9311], [12.798,-0.9046],
  [7.1954,-0.9251], [7.4535,2.5759], [8.1446,2.5331], [8.1928,3.2601],
  [8.4113,6.5191], [7.7104,6.5606], [7.8828,9.234], [9.6266,9.1414],
  [12.278,8.9994], [12.2594,8.12], [12.5422,8.1158], [12.5479,8.3081],
  [14.8576,8.2202], [14.9287,9.8726], [14.8099,13.1127], [6.3892,13.1029],
  [6.47,14.1032], [-2.9638,14.0929], [-12.4551,14.0824], [-12.8114,8.1393],
  [-14.4582,8.206], [-15.783,7.1737], [-16.0571,6.9602], [-16.4335,-0.6005],
  [-13.3816,-0.7528], [-13.4271,-1.6659], [-13.4797,-4.1728], [-10.0735,-4.2415],
  [-10.0779,-4.4437], [1.758,-4.6043], [1.7399,-6.1188], [0.76,-6.1029],
  [0.8535,-12.9866],
];

function dakvlak(contour, [a, b, hoogte]) {
  const section = new CrossSection([ccw(contour)]).offset(0.018, "Miter");
  const block = Manifold.extrude(section, z(topNap) + 1 - base).translate([0, 0, base]);
  const norm = Math.hypot(a, b, 1);
  // Overlap bij naden voorkomt haarlijnen na afronding van de meetpunten.
  return block.trimByPlane([a / norm, b / norm, -1 / norm], -z(hoogte) / norm);
}

// Hoofdkap met twee flauwe bovenvlakken en vier steilere schilden.
// Dakhellingen uit 3D BAG, per bouwdeel getoetst aan AHN4, AHN5 en AHN6.
const zuidelijkBovendak = dakvlak([
  [-7.8421,5.1099], [-8.8986,0.1015], [0.9744,-0.0509], [0.4942,5.1099],
], [0.001055,0.190908,14.774851]);

const noordelijkBovendak = dakvlak([
  [1.6636,9.5268], [-8.3809,9.5776], [-7.8421,5.1099], [0.4942,5.1099],
], [0.001031,-0.219553,16.872186]);

const oostelijkDakvlak = dakvlak([
  [1.6636,9.5268], [0.4942,5.1099], [0.9744,-0.0509], [5.0699,-4.3523],
  [5.3684,-2.9572], [6.1185,9.7162], [6.3509,13.6555],
], [-1.146677,0.084207,15.887601]);

const westelijkDakvlak = dakvlak([
  [-13.3865,-0.7685], [-13.3936,-1.0517], [-13.425,-1.6818], [-13.4784,-4.1898],
  [-13.3258,-4.1925], [-8.8986,0.1015], [-7.8421,5.1099], [-8.3809,9.5776],
  [-12.1862,13.7226], [-12.4738,13.7171], [-12.7878,8.484], [-11.9027,8.1687],
  [-12.1697,2.7179], [-13.2892,2.8792],
], [1.240603,-0.07038,25.831381]);

const zuidelijkDakvlak = dakvlak([
  [5.0257,-4.5586], [5.0699,-4.3523], [0.9744,-0.0509], [-8.8986,0.1015],
  [-13.3258,-4.1925], [-10.0712,-4.2584], [-10.0766,-4.4607], [0.9271,-4.6097],
  [0.9288,-4.4491],
], [0.016497,1.191766,14.810669]);

const noordelijkDakvlak = dakvlak([
  [-8.3809,9.5776], [1.6636,9.5268], [6.3509,13.6555], [6.4425,13.7357],
  [6.4712,14.0872], [-12.453,14.0666], [-12.4738,13.7171], [-12.1862,13.7226],
], [-0.003967,-1.213126,26.346197]);

const achterbouw = dakvlak([
  [-13.2892,2.8792], [-12.1697,2.7179], [-11.9027,8.1687], [-12.7878,8.484],
  [-12.8091,8.1224], [-14.4559,8.1892], [-16.056,6.9442], [-16.2368,3.3039],
], [0.050427,-0.011877,11.187619]);

const lageAchterbouw = dakvlak([
  [-16.4313,-0.6164], [-13.3865,-0.7685], [-13.2892,2.8792], [-16.2368,3.3039],
], [-0.151902,0.056729,2.047593]);

const noordvleugel = dakvlak([
  [6.1185,9.7162], [14.883,8.78], [14.929,9.8555], [14.8102,13.0956],
  [6.3905,13.0859], [6.4425,13.7357], [6.3509,13.6555],
], [0.001272,0.013889,8.226671]);

const zuidvleugel = dakvlak([
  [3.3604,-12.9746], [11.8802,-13.0147], [11.8389,-13.52], [12.9416,-13.5887],
  [12.9489,-13.0464], [13.0484,-5.8598], [1.7431,-5.954], [1.741,-6.1348],
  [0.7621,-6.1188], [0.8558,-13.0034],
], [-0.003145,0.003142,11.094]);

const voorbouwEnVerbinding = dakvlak([
  [14.883,8.78], [6.1185,9.7162], [5.3684,-2.9572], [5.0699,-4.3523],
  [5.0257,-4.5586], [0.9288,-4.4491], [0.9271,-4.6097], [1.7591,-4.6202],
  [1.7431,-5.954], [13.0484,-5.8598], [13.0608,-4.9469], [12.8693,-4.9472],
  [12.7993,-0.9216], [7.1967,-0.9421], [7.2687,0.048], [5.8962,-0.5398],
  [6.2005,0.9357], [7.3613,1.3029], [7.4547,2.5599], [8.1448,2.516],
  [8.4116,6.502], [7.7117,6.5436], [7.883,9.2179], [12.2793,8.9825],
  [12.2605,8.104], [12.5433,8.0998], [12.5491,8.2911], [14.8578,8.2041],
], [-0.014878,0.017254,9.613805]);

const lageAansluiting = dakvlak([
  [5.8962,-0.5398], [7.2687,0.048], [7.3613,1.3029], [6.2005,0.9357],
], [-0.038212,0.038511,4.746504]);

const smalleDakstrook = dakvlak([
  [14.6895,-4.9433], [13.0608,-4.9469], [13.0484,-5.8598], [12.9489,-13.0464],
  [14.6576,-13.1012],
], [-0.089307,0.014868,6.483108]);

const eindeDakstrook = dakvlak([
  [12.9416,-13.5887], [14.656,-13.6962], [14.6576,-13.1012], [12.9489,-13.0464],
], [-0.089307,0.014868,6.483108]);

// Het driehoekige fronton en de twee zuilen zijn massief reliëf op de gevel.
const fronton = hull([6.7,8.35].flatMap(x => [
  [x,2.38,z(9.02)], [x,6.65,z(9.02)], [x,2.38,z(9.66)], [x,6.65,z(9.66)], [x,4.52,z(11.04)],
]));
const basis = prism(rect(6.7,2.45,8.42,6.65),base,z(3.14));
const architrave = hull([
  [7.6,2.54,z(8.56)], [7.6,6.55,z(8.56)], [8.44,2.43,z(9.43)], [8.44,6.64,z(9.43)],
  [7.57,2.43,z(9.52)], [7.57,6.64,z(9.52)],
]);
function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}


const frontAngle = 86.2;
const uitsparingen = [
  roundArch([8.275,4.54],frontAngle,2.03,2.69,7.98,.56),
  roundArch([7.4,1.61],frontAngle,1.12,4.83,8.75,.41),
  roundArch([7.785,7.6],frontAngle,1.26,4.83,8.75,.41),
  squareNiche([7.4,1.61],frontAngle,1.05,2.76,4.35,.38),
  squareNiche([7.785,7.6],frontAngle,1.16,2.76,4.35,.38),
  squareNiche([8.2,3.54],frontAngle,.31,3.21,8.97,.24),
  squareNiche([8.37,5.66],frontAngle,.31,3.21,8.97,.24),
];
const clip = prism(footprint,base,z(topNap)+1);
const foundation = prism(footprint,base,0.65);
const church = union([
  foundation, zuidelijkBovendak, noordelijkBovendak, oostelijkDakvlak, westelijkDakvlak, zuidelijkDakvlak, noordelijkDakvlak,
  achterbouw, lageAchterbouw, noordvleugel, zuidvleugel, voorbouwEnVerbinding,
  lageAansluiting, smalleDakstrook, eindeDakstrook, basis, architrave, fronton,
]).intersect(clip).subtract(union(uitsparingen));

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "doopsgezinde-kerk-leeuwarden",
  base,
  nodes,
  catalog: {
    name: "Doopsgezinde Kerk",
    origin: [182340.2,579339.1],
    xAxis: [0.9919289272226776,-0.12679512348220706],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0080100000338421"],
    description: "Doopsgezinde schuilkerk aan de Wirdumerdijk in Leeuwarden met een samengestelde schildkap en classicistisch ingangsportiek.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 15.926,
      estimatedRidgeNapM: topNap,
      modelHeightM: 13.589,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000338421",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/24478",
      "https://www.visitleeuwarden.com/nl/locaties/314396027/doopsgezinde-kerk",
      "https://www.geloveninleeuwarden.nl/12-doopsgezinde-gemeente-leeuwarden",
      "https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0100.php",
      "https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Leeuwarden"
    ],
  },
});
