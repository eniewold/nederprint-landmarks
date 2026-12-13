// Lindengracht 165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173718",
  origin: [120685.81,488116.34],
  groundHeight: 43.226,
  groundSamplePoints: [[3.364,0.558],[3.899,-1.722],[2.829,2.838],[4.386,0.798]],
  groundNapM: 0.236,
  parts: [
  {
    vertices: [
      [-0.772,-5.214,-0.55],
      [-3.201,5.137,-0.55],
      [-1.95,5.422,-0.55],
      [-1.674,4.215,-0.55],
      [0.98,4.821,-0.55],
      [3.12,-4.3,-0.55],
      [-0.911,4.39,-0.55],
      [1.155,-4.761,-0.55],
      [-1.674,4.215,11.214],
      [-1.95,5.422,11.199],
      [-0.911,4.39,12.493],
      [-3.201,5.137,9.102],
      [-0.772,-5.214,9.34],
      [0.98,4.821,9.31],
      [3.12,-4.3,9.26],
      [1.155,-4.761,12.574],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,6],
      [10,6,8],
      [11,1,0],
      [0,12,11],
      [1,11,2],
      [9,2,11],
      [6,10,13],
      [13,4,6],
      [4,13,14],
      [14,5,4],
      [12,0,7],
      [7,15,12],
      [14,7,5],
      [7,14,15],
      [8,15,10],
      [8,9,11],
      [15,8,12],
      [8,11,12],
      [13,10,14],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.979,4.81],[-1.675,4.204]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.65,0.65],[7.66,9.83,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.12,-4.311],[0.979,4.81]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.15,0.668],[4.34,6.4,0.65],[7.41,9.46,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.773,-5.225],[3.12,-4.311]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.17,0.72],[4.36,6.42,0.65],[7.43,9.5,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-165-amsterdam",
  name: "Lindengracht 165 (Amsterdam)",
  description: "Lindengracht 165 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
