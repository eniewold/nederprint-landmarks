// Hoogte Kadijk 26–28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181230",
  origin: [122720.83,487003.71],
  groundHeight: 45.598,
  groundSamplePoints: [[3.294,5.647],[2.406,6.154],[4.181,5.139],[3.815,6.558]],
  groundNapM: 2.608,
  parts: [
  {
    vertices: [
      [0.851,5.499,-0.55],
      [4.401,3.47,-0.55],
      [-0.861,-5.505,-0.55],
      [-4.394,-3.434,-0.55],
      [-3.14,-1.299,-0.55],
      [0.547,-3.104,-0.55],
      [0.851,5.499,13.98],
      [-3.14,-1.299,11.197],
      [-3.14,-1.299,13.852],
      [-0.446,-1.713,11.224],
      [-0.446,-1.713,13.85],
      [4.401,3.47,13.952],
      [0.547,-3.104,11.222],
      [0.547,-3.104,13.828],
      [-4.394,-3.434,11.161],
      [-0.861,-5.505,11.182],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,11],
      [11,1,0],
      [13,9,12],
      [9,13,10],
      [1,11,12],
      [12,5,1],
      [13,12,11],
      [14,4,3],
      [4,14,7],
      [14,3,2],
      [2,15,14],
      [5,12,15],
      [15,2,5],
      [6,8,10],
      [13,11,10],
      [6,10,11],
      [7,14,9],
      [12,9,15],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.399,3.46],[0.849,5.489]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.49,6.74,0.65],[7.75,10.01,0.65],[11.02,13.27,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.91,
    sill: false,
    ledge: 3.82,
  },
  {
    line: [[-4.395,-3.445],[-0.862,-5.516]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.6,0.72],[3.79,5.35,0.65],[6.36,7.92,0.65],[8.93,10.49,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-2628-amsterdam",
  name: "Hoogte Kadijk 26–28 (Amsterdam)",
  description: "Hoogte Kadijk 26–28 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00284/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
