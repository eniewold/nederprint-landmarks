// Nieuwendijk 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179609",
  origin: [121473.33,487975.46],
  groundHeight: 45.288,
  groundSamplePoints: [[5.702,3.517],[6.585,2.454],[4.82,4.579],[6.51,4.187]],
  groundNapM: 2.298,
  parts: [
  {
    vertices: [
      [2.899,4.774,-0.55],
      [6.429,0.524,-0.55],
      [-3.48,-5.017,-0.55],
      [-5.92,-0.085,-0.55],
      [6.072,0.954,-0.55],
      [-3.96,-4.045,-0.55],
      [-3.96,-4.045,11.905],
      [-3.96,-4.045,11.393],
      [6.072,0.954,10.41],
      [6.072,0.954,11.945],
      [-3.48,-5.017,9.451],
      [2.899,4.774,11.943],
      [-5.92,-0.085,11.907],
      [6.429,0.524,9.422],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [9,7,8],
      [7,9,6],
      [10,5,2],
      [5,10,7],
      [3,12,0],
      [11,0,12],
      [7,3,5],
      [7,6,12],
      [3,7,12],
      [13,2,1],
      [2,13,10],
      [4,8,13],
      [13,1,4],
      [0,11,8],
      [8,4,0],
      [9,8,11],
      [10,8,7],
      [8,10,13],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.429,0.529],[2.899,4.779]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.32,0.595],[5.4,7.87,0.58],[8.77,11.25,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.89,
    sill: true,
    ledge: 4.84,
  },
  {
    line: [[-3.48,-5.011],[6.429,0.529]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.74,0.551],[4.82,6.81,0.551],[7.71,9.71,0.551]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-12-amsterdam",
  name: "Nieuwendijk 12 (Amsterdam)",
  description: "Nieuwendijk 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
