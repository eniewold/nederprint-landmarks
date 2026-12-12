// Wethouder De Vriesplantsoen 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104621",
  origin: [128112.37,478546.12],
  groundHeight: 42.105,
  groundSamplePoints: [[-1.367,8.346],[-1.881,8.346],[-0.853,8.347],[-1.368,9.397]],
  groundNapM: -0.885,
  parts: [
  {
    vertices: [
      [-2.388,-5.507,-0.55],
      [-2.393,6.984,-0.55],
      [-0.339,6.986,-0.55],
      [-0.336,4.796,-0.55],
      [0.374,4.087,-0.55],
      [2.714,4.088,-0.55],
      [2.717,-5.506,-0.55],
      [-2.392,4.56,-0.55],
      [-0.07,4.53,-0.55],
      [2.716,-2.041,-0.55],
      [-2.389,-2.038,-0.55],
      [-0.336,4.796,2.445],
      [-0.339,6.986,2.425],
      [-2.393,6.984,2.411],
      [-2.388,-5.507,5.521],
      [2.717,-5.506,5.501],
      [2.716,-2.041,8.937],
      [-2.389,-2.038,8.962],
      [2.714,4.088,2.871],
      [-2.392,4.56,2.433],
      [-0.07,4.53,2.449],
      [0.374,4.087,2.885],
    ],
    faces: [
      [4,5,9],
      [9,6,0],
      [3,7,1],
      [1,2,3],
      [10,4,9],
      [9,0,10],
      [8,7,3],
      [7,4,10],
      [4,7,8],
      [2,12,3],
      [11,3,12],
      [1,13,2],
      [12,2,13],
      [15,0,6],
      [0,15,14],
      [14,10,0],
      [10,14,17],
      [5,18,9],
      [16,9,18],
      [6,9,15],
      [16,15,9],
      [19,7,10],
      [10,17,19],
      [13,1,7],
      [7,19,13],
      [3,11,8],
      [20,8,11],
      [8,20,4],
      [21,4,20],
      [4,21,18],
      [18,5,4],
      [17,14,16],
      [15,16,14],
      [12,13,11],
      [19,20,11],
      [19,11,13],
      [17,16,21],
      [20,19,21],
      [18,21,16],
      [17,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.339,6.997],[-2.394,6.996]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-48-amsterdam",
  name: "Wethouder De Vriesplantsoen 48",
  description: "De gevel aan de waterzijde is circa 2,06 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-25_08-38-50_03678/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
