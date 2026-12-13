// Rozenstraat 80 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170080",
  origin: [120517.54,487337.43],
  groundHeight: 43.648,
  groundSamplePoints: [[2.999,-6.629],[6.026,-5.374],[-0.027,-7.883],[3.401,-7.599]],
  groundNapM: 0.658,
  parts: [
  {
    vertices: [
      [-3.57,-7.905,-0.55],
      [-8.299,3.884,-0.55],
      [-2.168,6.379,-0.55],
      [-1.527,4.807,-0.55],
      [4.287,7.122,-0.55],
      [8.536,-2.884,-0.55],
      [-7.934,2.976,-0.55],
      [-1.75,5.354,-0.55],
      [-1.75,5.354,3.164],
      [-2.168,6.379,3.089],
      [-1.527,4.807,11.202],
      [-1.75,5.354,11.202],
      [-7.934,2.976,3.118],
      [-7.934,2.976,11.21],
      [-8.299,3.884,3.052],
      [-3.57,-7.905,11.208],
      [8.536,-2.884,11.192],
      [4.287,7.122,11.194],
    ],
    faces: [
      [3,0,6],
      [6,1,2],
      [3,4,5],
      [6,2,7],
      [0,3,5],
      [6,7,3],
      [2,9,7],
      [8,7,9],
      [8,11,10],
      [3,7,8],
      [8,10,3],
      [12,13,8],
      [11,8,13],
      [1,14,2],
      [9,2,14],
      [14,1,6],
      [6,12,14],
      [16,0,5],
      [0,16,15],
      [12,6,0],
      [12,15,13],
      [15,12,0],
      [3,10,17],
      [17,4,3],
      [4,17,16],
      [16,5,4],
      [8,9,12],
      [14,12,9],
      [13,15,10],
      [10,11,13],
      [16,17,10],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.571,-7.891],[8.535,-2.872]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.61,0.692],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[4.286,7.135],[-1.528,4.819]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.65],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-80-amsterdam",
  name: "Rozenstraat 80 (Amsterdam)",
  description: "Rozenstraat 80 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01234/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
