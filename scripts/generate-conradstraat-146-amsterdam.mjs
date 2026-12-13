// Conradstraat 146 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185404",
  origin: [123939.79,487167.81],
  groundHeight: 43.922,
  groundSamplePoints: [[-3.94,4.06],[-3.186,4.815],[-4.694,3.304],[-4.684,4.801]],
  groundNapM: 0.932,
  parts: [
  {
    vertices: [
      [-4.493,1.597,-0.55],
      [-1.476,4.619,-0.55],
      [4.186,-1.104,-0.55],
      [2.765,-2.527,-0.55],
      [3.472,-3.233,-0.55],
      [1.871,-4.835,-0.55],
      [-1.603,-1.324,-0.55],
      [1.394,1.718,-0.55],
      [-4.493,1.597,14.099],
      [-1.603,-1.324,17.05],
      [1.871,-4.835,11.999],
      [3.472,-3.233,11.965],
      [2.765,-2.527,12.987],
      [-1.476,4.619,14.085],
      [4.186,-1.104,12.957],
      [1.394,1.718,17.017],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [8,0,6],
      [6,9,8],
      [4,11,5],
      [10,5,11],
      [3,12,11],
      [11,4,3],
      [10,6,5],
      [6,10,9],
      [13,1,0],
      [0,8,13],
      [2,14,3],
      [12,3,14],
      [7,15,14],
      [14,2,7],
      [1,13,7],
      [15,7,13],
      [10,11,12],
      [15,9,12],
      [12,14,15],
      [10,12,9],
      [8,9,15],
      [15,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.477,4.617],[-4.493,1.595]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.7,0.72],[4.78,7.09,0.58],[7.99,10.3,0.58],[11.2,13.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.43,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-146-amsterdam",
  name: "Conradstraat 146 (Amsterdam)",
  description: "Conradstraat 146 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01900/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
