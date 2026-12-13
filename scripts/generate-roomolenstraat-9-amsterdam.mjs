// Roomolenstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175356",
  origin: [121293.91,487936.73],
  groundHeight: 43.623,
  groundSamplePoints: [[2.445,4.346],[1.071,5.27],[3.82,3.422],[3.031,5.218]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-1.056,5.067,-0.55],
      [-0.309,4.625,-0.55],
      [4.444,1.372,-0.55],
      [0.447,-5.103,-0.55],
      [-4.189,-1.895,-0.55],
      [-2.036,1.721,-0.55],
      [-2.782,2.167,-0.55],
      [1.959,3.073,-0.55],
      [-1.869,-3.5,-0.55],
      [-0.309,4.625,11.219],
      [-1.056,5.067,9.89],
      [-2.782,2.167,9.832],
      [-2.036,1.721,11.162],
      [1.959,3.073,15.412],
      [4.444,1.372,10.61],
      [-4.189,-1.895,11.089],
      [0.447,-5.103,10.904],
      [-1.869,-3.5,15.394],
    ],
    faces: [
      [8,7,2],
      [8,2,3],
      [8,4,5],
      [5,6,0],
      [7,5,1],
      [7,8,5],
      [1,5,0],
      [0,10,1],
      [9,1,10],
      [11,0,6],
      [0,11,10],
      [11,6,5],
      [5,12,11],
      [1,9,7],
      [13,7,9],
      [7,13,14],
      [14,2,7],
      [15,5,4],
      [5,15,12],
      [2,14,3],
      [16,3,14],
      [16,8,3],
      [8,16,17],
      [15,4,8],
      [8,17,15],
      [16,14,17],
      [13,17,14],
      [15,17,13],
      [11,9,10],
      [9,11,12],
      [12,15,13],
      [9,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.442,1.378],[-1.057,5.073]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.4,4.04,0.509],[4.97,7.3,0.509],[8.2,10.53,0.509]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.45,
    sill: true,
    ledge: 4.69,
  },
  {
    line: [[-2.037,1.727],[-4.191,-1.89]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.31,0.72],[5.39,7.86,0.58],[8.76,11.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "roomolenstraat-9-amsterdam",
  name: "Roomolenstraat 9 (Amsterdam)",
  description: "Roomolenstraat 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004414?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
