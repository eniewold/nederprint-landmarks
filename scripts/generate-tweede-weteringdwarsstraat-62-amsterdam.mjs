// Tweede Weteringdwarsstraat 62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168489",
  origin: [121152.68,486041.75],
  groundHeight: 43.966,
  groundSamplePoints: [[1.274,6.264],[-0.723,6.669],[3.272,5.859],[1.483,7.293]],
  groundNapM: 0.976,
  parts: [
  {
    vertices: [
      [-4.62,-2.497,-0.55],
      [-2.988,5.764,-0.55],
      [5.001,4.145,-0.55],
      [3.757,-1.721,-0.55],
      [3.338,-4.069,-0.55],
      [1.542,-3.715,-0.55],
      [1.009,-6.409,-0.55],
      [-3.356,-5.548,-0.55],
      [-2.825,-2.853,-0.55],
      [-2.988,5.764,13.414],
      [-4.62,-2.497,13.278],
      [-2.825,-2.853,13.274],
      [1.009,-6.409,13.222],
      [1.542,-3.715,13.267],
      [-3.356,-5.548,13.23],
      [5.001,4.145,13.399],
      [3.338,-4.069,13.264],
      [3.757,-1.721,13.302],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [8,6,7],
      [1,8,0],
      [8,3,5],
      [6,8,5],
      [1,3,8],
      [10,1,0],
      [1,10,9],
      [11,0,8],
      [0,11,10],
      [5,13,12],
      [12,6,5],
      [12,7,6],
      [7,12,14],
      [1,9,15],
      [15,2,1],
      [14,8,7],
      [8,14,11],
      [16,5,4],
      [5,16,13],
      [3,17,16],
      [16,4,3],
      [2,15,17],
      [17,3,2],
      [13,16,17],
      [14,12,11],
      [9,10,11],
      [17,15,9],
      [13,11,12],
      [17,9,11],
      [17,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.001,4.131],[-2.989,5.751]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.64,0.612],[4.72,6.79,0.58],[7.69,9.75,0.58],[10.65,12.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.36,
    sill: true,
    ledge: 4.16,
  },
  {
    line: [[-3.357,-5.561],[1.009,-6.423]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.59,0.72],[4.67,6.7,0.58],[7.6,9.62,0.58],[10.52,12.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-62-amsterdam",
  name: "Tweede Weteringdwarsstraat 62 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 62 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00507/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
