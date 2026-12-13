// Egelantiersstraat 83–85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172612",
  origin: [120581.26,487739.39],
  groundHeight: 43.507,
  groundSamplePoints: [[2.465,-7.08],[0.253,-7.849],[4.678,-6.312],[2.81,-8.072]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [6.45,-4.28,-0.55],
      [-2.4,-7.353,-0.55],
      [-6.435,4.265,-0.55],
      [2.415,7.339,-0.55],
      [5.688,-2.084,-0.55],
      [-3.293,-4.783,-0.55],
      [3.466,4.313,-0.55],
      [-5.41,1.312,-0.55],
      [-5.41,1.312,12.416],
      [-3.293,-4.783,6.496],
      [-3.293,-4.783,12.13],
      [-6.435,4.265,9.297],
      [2.415,7.339,9.253],
      [3.466,4.313,12.45],
      [-2.4,-7.353,5.525],
      [6.45,-4.28,5.603],
      [5.688,-2.084,6.432],
      [5.688,-2.084,12.149],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [3,7,2],
      [7,3,6],
      [4,5,6],
      [7,6,5],
      [9,7,5],
      [9,10,8],
      [7,9,8],
      [11,2,7],
      [7,8,11],
      [2,11,12],
      [12,3,2],
      [3,12,6],
      [13,6,12],
      [14,1,0],
      [0,15,14],
      [17,9,16],
      [9,17,10],
      [6,13,16],
      [16,4,6],
      [17,16,13],
      [14,5,1],
      [5,14,9],
      [4,16,15],
      [15,0,4],
      [11,8,12],
      [13,12,8],
      [8,10,13],
      [17,13,10],
      [9,14,16],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.411,7.35],[-6.439,4.276]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.31,0.557],[3.94,5.88,0.557],[6.89,8.82,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 9.74,
    sill: false,
    ledge: 3.55,
  },
  {
    line: [[-2.403,-7.342],[6.447,-4.268]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.57,0.557],[3.76,5.05,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-8385-amsterdam",
  name: "Egelantiersstraat 83–85 (Amsterdam)",
  description: "Egelantiersstraat 83–85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00849/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
