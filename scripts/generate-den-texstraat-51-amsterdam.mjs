// Den Texstraat 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179090",
  origin: [121517.37,485782.55],
  groundHeight: 44.067,
  groundSamplePoints: [[-0.791,-7.873],[-2.329,-7.721],[0.746,-8.026],[-0.895,-8.918]],
  groundNapM: 1.077,
  parts: [
  {
    vertices: [
      [-2.418,6.842,-0.55],
      [3.73,6.223,-0.55],
      [2.417,-6.833,-0.55],
      [-3.732,-6.223,-0.55],
      [3.178,0.73,-0.55],
      [2.947,-1.57,-0.55],
      [3.73,6.223,13.993],
      [-2.418,6.842,14.037],
      [0.916,-1.068,16.443],
      [0.916,-1.068,14.19],
      [2.947,-1.57,14.182],
      [2.947,-1.57,16.567],
      [2.417,-6.833,14.31],
      [-3.732,-6.223,14.354],
      [3.178,0.73,14.127],
      [3.178,0.73,16.512],
      [1.234,1.006,14.138],
      [1.234,1.006,16.399],
    ],
    faces: [
      [0,1,4],
      [3,5,2],
      [4,3,0],
      [3,4,5],
      [0,7,6],
      [6,1,0],
      [8,9,10],
      [10,11,8],
      [5,10,2],
      [12,2,10],
      [7,0,3],
      [3,13,7],
      [12,3,2],
      [3,12,13],
      [14,15,10],
      [5,4,14],
      [11,10,15],
      [10,5,14],
      [1,6,4],
      [14,4,6],
      [16,17,14],
      [15,14,17],
      [17,16,9],
      [9,8,17],
      [12,10,9],
      [7,13,9],
      [14,6,16],
      [12,9,13],
      [7,16,6],
      [7,9,16],
      [11,15,8],
      [17,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.733,-6.225],[2.417,-6.835]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.93,0.645],[5.01,7.28,0.58],[8.18,10.46,0.58],[11.36,13.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.27,
    sill: true,
    ledge: 4.45,
  },
  {
    line: [[3.73,6.221],[-2.419,6.84]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.84,0.645],[4.92,7.12,0.58],[8.02,10.23,0.58],[11.13,13.33,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-51-amsterdam",
  name: "Den Texstraat 51 (Amsterdam)",
  description: "Den Texstraat 51 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track07_Sphere_00113/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
