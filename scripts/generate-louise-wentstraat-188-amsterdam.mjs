// Louise Wentstraat 188 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170401",
  origin: [123350.69,486454.9],
  groundHeight: 44.559,
  groundSamplePoints: [[-3.902,3.931],[-7.174,0.669],[-0.629,7.193],[-4.643,4.675]],
  groundNapM: 1.569,
  parts: [
  {
    vertices: [
      [3.593,9.497,-0.55],
      [9.501,3.565,-0.55],
      [-3.601,-9.501,-0.55],
      [-9.497,-3.55,-0.55],
      [6.654,6.424,-0.55],
      [-6.469,-6.607,-0.55],
      [-3.601,-9.501,8.946],
      [9.501,3.565,8.995],
      [-6.469,-6.607,11.812],
      [3.593,9.497,8.802],
      [-9.497,-3.55,8.804],
      [6.654,6.424,11.834],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [6,2,1],
      [1,7,6],
      [6,5,2],
      [5,6,8],
      [3,10,9],
      [9,0,3],
      [10,3,5],
      [5,8,10],
      [4,11,7],
      [7,1,4],
      [0,9,4],
      [11,4,9],
      [8,6,7],
      [7,11,8],
      [10,8,11],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.601,-9.501],[9.501,3.565]],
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
    line: [[3.593,9.497],[-9.497,-3.55]],
    bays: 6,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.08,0.74,6,0],[4.1,5.78,0.74,6,0],[6.8,8.48,0.74,6,0]],
    depth: 0.41,
    bands: [3.67,8.98],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[9.501,3.565],[3.593,9.497]],
    bays: 3,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.36,0.74,3,0],[4.38,6.27,0.74,3,0],[7.29,9.17,0.74,3,0]],
    depth: 0.41,
    bands: [3.95,9.67],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "louise-wentstraat-188-amsterdam",
  name: "Louise Wentstraat 188 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001559?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2017/03/23/TMX7316010203-000220/pano_0001_000297/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002047/pano_0000_003526/equirectangular/panorama_4000.jpg"],
});
