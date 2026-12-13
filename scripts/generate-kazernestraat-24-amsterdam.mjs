// Kazernestraat 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181677",
  origin: [123298.31,486327.49],
  groundHeight: 44.138,
  groundSamplePoints: [[6.543,4.401],[7.288,5.141],[5.529,5.421],[6.274,6.161]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [2.541,6.509,-0.55],
      [6.595,2.429,-0.55],
      [-2.148,-6.273,-0.55],
      [-4.502,-3.907,-0.55],
      [-5.221,-4.622,-0.55],
      [-6.925,-2.911,-0.55],
      [-6.166,-2.157,-0.55],
      [1.175,5.149,-0.55],
      [5.323,1.162,-0.55],
      [-2.249,-6.171,-0.55],
      [2.541,6.509,12.987],
      [1.175,5.149,15.86],
      [-6.925,-2.911,12.864],
      [-5.221,-4.622,12.878],
      [-4.502,-3.907,12.994],
      [-6.166,-2.157,12.987],
      [6.595,2.429,13.079],
      [-4.502,-3.907,15.985],
      [-2.249,-6.171,15.928],
      [5.323,1.162,15.755],
      [-2.148,-6.273,15.925],
      [-6.166,-2.157,16.028],
    ],
    faces: [
      [3,5,6],
      [8,0,1],
      [9,8,2],
      [5,3,4],
      [0,8,7],
      [3,8,9],
      [7,3,6],
      [8,3,7],
      [7,11,10],
      [10,0,7],
      [12,5,4],
      [4,13,12],
      [13,4,3],
      [3,14,13],
      [5,12,6],
      [15,6,12],
      [0,10,1],
      [16,1,10],
      [14,3,9],
      [14,18,17],
      [18,14,9],
      [16,8,1],
      [8,16,19],
      [19,2,8],
      [2,19,20],
      [20,9,2],
      [9,20,18],
      [17,15,14],
      [15,17,21],
      [15,21,11],
      [7,6,15],
      [15,11,7],
      [10,11,19],
      [19,16,10],
      [12,13,14],
      [14,15,12],
      [20,19,18],
      [21,17,11],
      [18,19,17],
      [11,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.595,2.429],[2.541,6.509]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.91,0.57,2,0],[10.93,13.08,0.57,2,0]],
    depth: 0.41,
    bands: [4.15,13.58],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-4.502,-3.907],[-2.148,-6.273]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.26,0.57,1,0.37],[4.28,6.26,0.57,1,0],[7.28,9.27,0.57,1,0],[10.29,12.27,0.57,1,0],[13.29,15.28,0.57,1,0]],
    depth: 0.29,
    bands: [15.78],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-6.925,-2.911],[-5.221,-4.622]],
    bays: 1,
    margin: 0.28,
    entrance: -1,
    storeys: [[0.81,3.31,0.57,1,0.37],[4.33,6.3,0.57,1,0],[7.32,9.29,0.57,1,0],[10.31,12.28,0.57,1,0]],
    depth: 0.29,
    bands: [12.78],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "kazernestraat-24-amsterdam",
  name: "Kazernestraat 24",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00585/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00588/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00581/equirectangular/panorama_4000.jpg"],
});
