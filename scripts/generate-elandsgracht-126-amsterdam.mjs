// Elandsgracht 126 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174156",
  origin: [120386.75,486941.16],
  groundHeight: 43.792,
  groundSamplePoints: [[3.362,-6.362],[1.958,-7.102],[4.765,-5.621],[3.852,-7.291]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [5.54,-3.699,-0.55],
      [-0.074,-6.66,-0.55],
      [-5.529,3.673,-0.55],
      [0.083,6.636,-0.55],
      [4.873,-4.051,-0.55],
      [0.803,-6.198,-0.55],
      [-0.427,5.386,14.607],
      [-0.427,5.386,12.019],
      [-3.928,3.132,11.897],
      [-3.928,3.132,14.533],
      [-0.074,-6.66,11.779],
      [0.803,-6.198,11.808],
      [0.803,-6.198,14.475],
      [5.54,-3.699,11.961],
      [0.083,6.636,12.055],
      [-5.529,3.673,11.874],
      [4.873,-4.051,14.555],
      [4.873,-4.051,11.939],
    ],
    faces: [
      [2,5,1],
      [5,2,3],
      [3,0,4],
      [5,3,4],
      [8,9,7],
      [6,7,9],
      [10,1,5],
      [5,11,10],
      [12,8,11],
      [8,12,9],
      [3,14,13],
      [13,0,3],
      [10,2,1],
      [2,10,15],
      [2,15,3],
      [14,3,15],
      [7,6,16],
      [16,17,7],
      [17,4,0],
      [0,13,17],
      [11,5,4],
      [17,16,12],
      [17,11,4],
      [11,17,12],
      [10,11,8],
      [17,13,7],
      [15,10,8],
      [14,7,13],
      [15,8,7],
      [7,14,15],
      [6,9,16],
      [12,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.075,-6.649],[5.539,-3.687]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.07,0.656],[3.7,5.46,0.65],[6.56,8.32,0.65],[9.68,11.44,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.91,
    sill: false,
    ledge: 3.31,
    top: {"center":3.17,"width":5.27,"peak":14.56,"eave":11.76,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.083,6.648],[-5.53,3.685]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.78,0.656],[3.97,5.72,0.65],[6.73,8.47,0.65],[9.48,11.22,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-126-amsterdam",
  name: "Elandsgracht 126 (Amsterdam)",
  description: "Elandsgracht 126 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
