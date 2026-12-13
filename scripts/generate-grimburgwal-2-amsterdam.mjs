// Grimburgwal 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179477",
  origin: [121370.51,486937.86],
  groundHeight: 44.061,
  groundSamplePoints: [[0.571,4.91],[-0.443,4.874],[1.585,4.945],[0.535,5.959]],
  groundNapM: 1.071,
  parts: [
  {
    vertices: [
      [-1.414,3.48,-0.55],
      [2.642,3.621,-0.55],
      [1.42,-3.474,-0.55],
      [-2.638,-3.666,-0.55],
      [-2.433,-2.47,-0.55],
      [1.018,3.564,-0.55],
      [-0.454,-3.563,-0.55],
      [1.018,3.564,13.663],
      [-1.414,3.48,10.065],
      [2.642,3.621,10.966],
      [-2.433,-2.47,10.445],
      [-2.433,-2.47,8.719],
      [-0.243,-2.538,11.832],
      [-0.243,-2.538,13.732],
      [-0.454,-3.563,11.601],
      [-0.454,-3.563,13.744],
      [1.42,-3.474,10.642],
      [-2.638,-3.666,8.509],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [4,6,3],
      [6,4,5],
      [6,5,2],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [10,11,12],
      [12,13,10],
      [15,12,14],
      [12,15,13],
      [1,9,16],
      [16,2,1],
      [17,4,3],
      [4,17,11],
      [17,3,6],
      [6,14,17],
      [16,6,2],
      [14,16,15],
      [6,16,14],
      [11,0,4],
      [11,10,8],
      [0,11,8],
      [11,14,12],
      [14,11,17],
      [16,9,13],
      [13,15,16],
      [7,13,9],
      [7,10,13],
      [10,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.646,3.631],[-1.41,3.49]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.65,0.58],[8.55,10.91,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.55,
    sill: true,
    ledge: 4.73,
    top: {"center":2.03,"width":2.98,"peak":13.94,"eave":11.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "grimburgwal-2-amsterdam",
  name: "Grimburgwal 2 (Amsterdam)",
  description: "Grimburgwal 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01337/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003748?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
