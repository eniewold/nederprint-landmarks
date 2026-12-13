// Eerste Weteringdwarsstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177295",
  origin: [121020.33,486134.02],
  groundHeight: 43.808,
  groundSamplePoints: [[-1.28,-5.353],[-0.241,-5.582],[-1.505,-6.379],[-0.467,-6.607]],
  groundNapM: 0.818,
  parts: [
  {
    vertices: [
      [1.087,-4.497,-0.55],
      [-3.067,-3.584,-0.55],
      [-1.245,4.25,-0.55],
      [1.721,3.614,-0.55],
      [1.889,4.395,-0.55],
      [3.159,4.125,-0.55],
      [2.992,3.341,-0.55],
      [2.912,3.357,-0.55],
      [-0.973,-4.043,-0.55],
      [0.813,3.807,-0.55],
      [3.159,4.125,8.362],
      [1.889,4.395,10.233],
      [-0.973,-4.043,11.58],
      [1.087,-4.497,8.544],
      [2.992,3.341,8.35],
      [2.912,3.357,8.466],
      [1.721,3.614,10.221],
      [0.813,3.807,11.557],
      [-1.245,4.25,8.492],
      [-3.067,-3.584,8.459],
    ],
    faces: [
      [8,1,2],
      [7,4,5],
      [5,6,7],
      [3,8,9],
      [8,2,9],
      [4,7,3],
      [8,3,0],
      [0,3,7],
      [4,11,10],
      [10,5,4],
      [13,8,0],
      [8,13,12],
      [5,10,14],
      [14,6,5],
      [14,7,6],
      [7,14,15],
      [16,4,3],
      [4,16,11],
      [9,17,16],
      [16,3,9],
      [19,2,1],
      [2,19,18],
      [19,1,8],
      [8,12,19],
      [7,15,0],
      [13,0,15],
      [2,18,9],
      [17,9,18],
      [10,11,16],
      [15,14,10],
      [12,13,15],
      [16,17,12],
      [15,10,16],
      [16,12,15],
      [17,18,19],
      [19,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.066,-3.578],[1.087,-4.492]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.36,6.04,0.58],[6.94,8.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.26,
    sill: true,
    ledge: 3.8,
    top: {"center":2.13,"width":3.17,"peak":13.4,"eave":9.11,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-17-amsterdam",
  name: "Eerste Weteringdwarsstraat 17 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00372/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
