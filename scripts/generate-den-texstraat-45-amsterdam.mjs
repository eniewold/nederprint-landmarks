// Den Texstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179792",
  origin: [121498.94,485784.3],
  groundHeight: 43.975,
  groundSamplePoints: [[0.807,7.975],[-0.748,8.132],[2.361,7.819],[0.912,9.02]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [0.258,-6.525,-0.55],
      [0.187,-7.156,-0.55],
      [-1.613,-6.994,-0.55],
      [-1.563,-6.348,-0.55],
      [-3.753,-6.132,-0.55],
      [-2.438,6.947,-0.55],
      [3.782,6.322,-0.55],
      [2.467,-6.742,-0.55],
      [0.187,-7.156,14.441],
      [0.258,-6.525,14.427],
      [-1.613,-6.994,14.443],
      [-1.563,-6.348,14.428],
      [3.782,6.322,14.129],
      [-2.438,6.947,14.133],
      [-3.753,-6.132,14.429],
      [2.467,-6.742,14.425],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,0,5],
      [0,3,5],
      [0,9,1],
      [8,1,9],
      [8,2,1],
      [2,8,10],
      [11,3,2],
      [2,10,11],
      [5,13,12],
      [12,6,5],
      [13,5,4],
      [4,14,13],
      [11,4,3],
      [4,11,14],
      [15,0,7],
      [0,15,9],
      [6,12,7],
      [15,7,12],
      [10,8,11],
      [13,14,11],
      [15,12,9],
      [9,11,8],
      [13,9,12],
      [13,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.753,-6.134],[2.467,-6.745]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.96,0.65],[5.04,7.34,0.58],[8.24,10.54,0.58],[11.44,13.74,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.38,
    sill: true,
    ledge: 4.48,
  },
  {
    line: [[3.781,6.319],[-2.438,6.945]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.88,0.65],[4.96,7.19,0.58],[8.09,10.33,0.58],[11.23,13.46,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-45-amsterdam",
  name: "Den Texstraat 45 (Amsterdam)",
  description: "Den Texstraat 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00869/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
