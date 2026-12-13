// Westerstraat 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172739",
  origin: [120796.65,487965.4],
  groundHeight: 43.586,
  groundSamplePoints: [[3.558,0.859],[4.319,-2.285],[2.797,4.004],[4.579,1.106]],
  groundNapM: 0.596,
  parts: [
  {
    vertices: [
      [-3.899,5.501,-0.55],
      [0.724,6.843,-0.55],
      [3.769,-5.737,-0.55],
      [-0.489,-6.907,-0.55],
      [0.827,6.421,-0.55],
      [-0.124,6.597,-0.55],
      [-0.489,-6.907,16.779],
      [3.769,-5.737,16.647],
      [0.827,6.421,16.556],
      [0.827,6.421,14.64],
      [-0.029,6.272,14.671],
      [-0.029,6.272,16.581],
      [-0.124,6.597,16.579],
      [-0.124,6.597,14.677],
      [-3.899,5.501,16.697],
      [0.724,6.843,14.647],
    ],
    faces: [
      [3,4,2],
      [4,3,0],
      [4,5,1],
      [5,4,0],
      [7,3,2],
      [3,7,6],
      [10,11,8],
      [8,9,10],
      [9,8,7],
      [2,4,9],
      [9,7,2],
      [0,14,13],
      [13,5,0],
      [12,13,14],
      [5,13,15],
      [15,1,5],
      [14,0,3],
      [3,6,14],
      [1,15,9],
      [9,4,1],
      [13,12,11],
      [11,10,13],
      [7,8,11],
      [14,6,11],
      [11,12,14],
      [7,11,6],
      [9,15,10],
      [13,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.724,6.832],[-3.9,5.49]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.91,0.522],[4.99,7.11,0.522],[8.01,10.14,0.522],[11.04,13.16,0.522],[14.06,16.19,0.522]],
    depth: 0.41,
    arch: 0,
    crown: 16.55,
    sill: true,
    ledge: 4.15,
  },
  {
    line: [[3.768,-5.748],[0.724,6.832]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.63,0.532],[4.71,6.83,0.532],[7.73,9.86,0.532],[10.76,12.88,0.532],[13.78,15.91,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-67-amsterdam",
  name: "Westerstraat 67 (Amsterdam)",
  description: "Westerstraat 67 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00428/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
