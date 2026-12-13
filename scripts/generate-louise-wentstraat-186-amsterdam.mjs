// Louise Wentstraat 186 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170398",
  origin: [123337.59,486441.84],
  groundHeight: 44.539,
  groundSamplePoints: [[-3.899,3.937],[-7.174,0.671],[-0.623,7.202],[-4.64,4.68]],
  groundNapM: 1.549,
  parts: [
  {
    vertices: [
      [-9.371,-3.682,-0.55],
      [-9.242,-3.552,-0.55],
      [-9.369,-3.42,-0.55],
      [3.603,9.51,-0.55],
      [9.499,3.559,-0.55],
      [-3.602,-9.504,-0.55],
      [6.634,6.451,-0.55],
      [-6.471,-6.609,-0.55],
      [-3.602,-9.504,8.937],
      [9.499,3.559,8.991],
      [3.603,9.51,8.855],
      [-9.369,-3.42,8.807],
      [-9.242,-3.552,8.933],
      [-6.471,-6.609,11.783],
      [-9.371,-3.682,8.933],
      [6.634,6.451,11.833],
    ],
    faces: [
      [7,4,5],
      [1,7,0],
      [1,2,3],
      [4,7,6],
      [6,7,1],
      [6,1,3],
      [8,5,4],
      [4,9,8],
      [2,11,3],
      [10,3,11],
      [11,2,1],
      [1,12,11],
      [8,7,5],
      [7,8,13],
      [14,0,7],
      [7,13,14],
      [6,15,9],
      [9,4,6],
      [3,10,6],
      [15,6,10],
      [12,1,0],
      [0,14,12],
      [13,8,9],
      [9,15,13],
      [10,11,12],
      [13,15,12],
      [12,14,13],
      [10,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.602,-9.504],[9.499,3.559]],
    bays: 6,
    margin: 0.42,
    entrance: 3,
    storeys: [[0.81,3.16,0.74,6,0],[4.18,5.92,0.74,6,0],[6.94,8.68,0.74,6,0]],
    depth: 0.41,
    bands: [3.75,9.18],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[3.603,9.51],[-9.369,-3.42]],
    bays: 6,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.12,0.74,6,0],[4.14,5.85,0.74,6,0],[6.87,8.58,0.74,6,0]],
    depth: 0.41,
    bands: [3.71,9.08],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-9.371,-3.682],[-3.602,-9.504]],
    bays: 3,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.32,0.74,3,0],[4.34,6.2,0.74,3,0],[7.22,9.08,0.74,3,0]],
    depth: 0.41,
    bands: [3.91,9.58],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "louise-wentstraat-186-amsterdam",
  name: "Louise Wentstraat 186 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002047/pano_0000_003530/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001559?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2016/11/24/TMX7316010203-000191/pano_0001_000298/equirectangular/panorama_4000.jpg"],
});
