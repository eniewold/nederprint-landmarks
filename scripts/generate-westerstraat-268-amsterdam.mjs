// Westerstraat 268 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174908",
  origin: [120437.96,487898.33],
  groundHeight: 43.556,
  groundSamplePoints: [[0.209,-3.471],[-1.815,-4.069],[2.233,-2.874],[0.506,-4.478]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [-2.184,1.861,-0.55],
      [2.564,3.311,-0.55],
      [3.874,-0.98,-0.55],
      [-4.222,-3.37,-0.55],
      [-3.115,-0.528,-0.55],
      [3.181,1.29,-0.55],
      [-2.184,1.861,9.027],
      [-3.115,-0.528,12.369],
      [-4.222,-3.37,8.425],
      [2.564,3.311,8.905],
      [3.181,1.29,12.372],
      [3.874,-0.98,8.508],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [5,4,0],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.221,-3.371],[3.875,-0.982]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.87,0.627],[4.06,5.84,0.627],[6.85,8.62,0.627]],
    depth: 0.41,
    arch: 0,
    crown: 9.26,
    sill: false,
    ledge: 3.39,
  },
  {
    line: [[2.565,3.309],[-2.184,1.859]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.04,0.54],[4.23,6.17,0.54],[7.18,9.12,0.54]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-268-amsterdam",
  name: "Westerstraat 268 (Amsterdam)",
  description: "Westerstraat 268 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01980/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
