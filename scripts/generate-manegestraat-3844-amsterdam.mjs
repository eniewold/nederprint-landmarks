// Manegestraat 38–44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170365",
  origin: [122329.52,486351.57],
  groundHeight: 43.954,
  groundSamplePoints: [[7.925,2.483],[8.214,1.429],[7.636,3.538],[8.938,2.761]],
  groundNapM: 0.964,
  parts: [
  {
    vertices: [
      [6.043,4.238,-0.55],
      [7.276,0.042,-0.55],
      [-7.961,-4.374,-0.55],
      [-8.599,-2.176,-0.55],
      [-3.989,-0.84,-0.55],
      [-4.568,1.16,-0.55],
      [-3.576,-3.104,-0.55],
      [-4.174,-0.893,-0.55],
      [7.276,0.042,14.933],
      [6.043,4.238,14.894],
      [-4.568,1.16,14.651],
      [-3.989,-0.84,14.669],
      [-4.174,-0.893,14.665],
      [-4.174,-0.893,11.932],
      [-3.576,-3.104,11.9],
      [-3.576,-3.104,14.684],
      [-8.599,-2.176,11.972],
      [-7.961,-4.374,11.939],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [6,7,4],
      [4,5,0],
      [7,6,3],
      [1,4,0],
      [0,9,1],
      [8,1,9],
      [5,10,0],
      [9,0,10],
      [10,5,4],
      [4,11,10],
      [15,13,14],
      [13,15,12],
      [3,16,13],
      [13,7,3],
      [14,6,1],
      [14,8,15],
      [8,14,1],
      [17,3,2],
      [3,17,16],
      [13,12,11],
      [4,7,13],
      [13,11,4],
      [14,2,6],
      [2,14,17],
      [9,10,11],
      [15,8,11],
      [11,12,15],
      [9,11,8],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.201,0.018],[6.045,4.235]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.1,0.72],[5.18,7.59,0.58],[8.49,10.9,0.58],[11.8,14.22,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.86,
    sill: true,
    ledge: 4.62,
  },
  {
    line: [[-3.986,-0.842],[-8.596,-2.179]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.32,0.52],[5.4,7.88,0.52],[8.78,11.26,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "manegestraat-3844-amsterdam",
  name: "Manegestraat 38–44 (Amsterdam)",
  description: "Manegestraat 38–44 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004252?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
