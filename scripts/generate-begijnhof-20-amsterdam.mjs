// Begijnhof 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175515",
  origin: [121135.72,486996.0],
  groundHeight: 43.217,
  groundSamplePoints: [[-2.804,-1.254],[-2.078,-2.878],[-3.53,0.37],[-3.763,-1.682]],
  groundNapM: 0.227,
  parts: [
  {
    vertices: [
      [3.1,-2.461,-0.55],
      [0.124,-3.847,-0.55],
      [-0.137,-3.93,-0.55],
      [-3.025,2.534,-0.55],
      [-0.008,3.989,-0.55],
      [1.617,-3.151,-0.55],
      [-1.234,3.398,-0.55],
      [3.1,-2.461,11.26],
      [-0.008,3.989,11.62],
      [-1.234,3.398,13.716],
      [-3.025,2.534,10.529],
      [1.617,-3.151,13.78],
      [-0.137,-3.93,10.702],
      [0.124,-3.847,11.139],
    ],
    faces: [
      [3,1,2],
      [5,3,6],
      [6,4,0],
      [3,5,1],
      [5,6,0],
      [4,8,7],
      [7,0,4],
      [3,10,6],
      [9,6,10],
      [6,9,8],
      [8,4,6],
      [7,5,0],
      [5,7,11],
      [12,2,1],
      [1,13,12],
      [10,3,2],
      [2,12,10],
      [13,1,5],
      [5,11,13],
      [8,9,7],
      [11,7,9],
      [10,11,9],
      [13,10,12],
      [11,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.023,2.545],[-0.12,-3.951]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.15,0.548],[5.23,7.53,0.548],[8.43,10.74,0.548]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.38,
    sill: true,
    ledge: 4.67,
  },
  {
    line: [[-0.12,-3.951],[3.102,-2.45]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.35,0.72],[5.43,7.94,0.58],[8.84,11.35,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-20-amsterdam",
  name: "Begijnhof 20 (Amsterdam)",
  description: "Begijnhof 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
