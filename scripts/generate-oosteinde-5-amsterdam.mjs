// Oosteinde 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171465",
  origin: [121920.93,485853.53],
  groundHeight: 44.918,
  groundSamplePoints: [[-8.265,-1.988],[-8.727,0.004],[-7.803,-3.979],[-9.288,-2.225]],
  groundNapM: 1.928,
  parts: [
  {
    vertices: [
      [-7.875,2.289,-0.55],
      [6.049,5.602,-0.55],
      [7.905,-2.252,-0.55],
      [-6.026,-5.678,-0.55],
      [1.022,-3.945,-0.55],
      [-0.81,3.971,-0.55],
      [-0.81,3.971,14.22],
      [-7.875,2.289,12.0],
      [6.049,5.602,12.137],
      [7.905,-2.252,12.114],
      [-6.026,-5.678,11.989],
      [1.022,-3.945,14.208],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.874,2.301],[-6.026,-5.666]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.25,0.614],[4.33,6.11,0.58],[7.01,8.79,0.58],[9.69,11.47,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.11,
    sill: true,
    ledge: 3.77,
  },
  {
    line: [[7.905,-2.241],[6.049,5.614]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.29,0.608],[4.37,6.18,0.58],[7.08,8.89,0.58],[9.79,11.59,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosteinde-5-amsterdam",
  name: "Oosteinde 5 (Amsterdam)",
  description: "Oosteinde 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03844/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004725?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
