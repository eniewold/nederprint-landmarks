// Raadhuisstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177526",
  origin: [120985.42,487373.06],
  groundHeight: 44.458,
  groundSamplePoints: [[1.189,6.936],[2.332,6.708],[0.046,7.165],[1.395,7.966]],
  groundNapM: 1.468,
  parts: [
  {
    vertices: [
      [1.294,-6.05,-0.55],
      [-3.135,-5.292,-0.55],
      [-1.361,6.084,-0.55],
      [3.21,5.17,-0.55],
      [-2.726,-2.674,-0.55],
      [0.596,-5.93,-0.55],
      [1.294,-6.05,11.99],
      [3.21,5.17,12.29],
      [-1.361,6.084,12.301],
      [-2.726,-2.674,6.932],
      [-2.726,-2.674,12.067],
      [-3.135,-5.292,7.086],
      [0.596,-5.93,7.081],
      [0.596,-5.93,11.991],
    ],
    faces: [
      [4,2,3],
      [4,0,5],
      [5,1,4],
      [0,4,3],
      [3,7,6],
      [6,0,3],
      [9,2,4],
      [9,10,8],
      [2,9,8],
      [2,8,7],
      [7,3,2],
      [9,4,1],
      [1,11,9],
      [12,1,5],
      [1,12,11],
      [10,9,12],
      [12,13,10],
      [12,5,0],
      [12,6,13],
      [6,12,0],
      [9,11,12],
      [8,10,7],
      [6,7,10],
      [13,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.209,5.155],[-1.361,6.07]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.51,3.27,0.72],[4.53,6.35,0.58],[6.98,8.8,0.58],[9.81,11.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.25,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "raadhuisstraat-17-amsterdam",
  name: "Raadhuisstraat 17 (Amsterdam)",
  description: "Raadhuisstraat 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00734/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004604?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
