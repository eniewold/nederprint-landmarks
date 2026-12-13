// Warmoesstraat 95 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177744",
  origin: [121629.9,487515.91],
  groundHeight: 44.406,
  groundSamplePoints: [[9.633,-4.706],[9.146,-5.735],[10.121,-3.677],[10.582,-5.156]],
  groundNapM: 1.416,
  parts: [
  {
    vertices: [
      [9.389,-2.067,-0.55],
      [7.439,-6.182,-0.55],
      [-10.088,2.672,-0.55],
      [-10.054,2.717,-0.55],
      [-7.063,5.873,-0.55],
      [8.422,-4.108,-0.55],
      [-8.488,4.391,-0.55],
      [-8.488,4.391,13.718],
      [-10.054,2.717,10.524],
      [-10.088,2.672,10.443],
      [9.389,-2.067,10.445],
      [-7.063,5.873,10.811],
      [7.439,-6.182,10.461],
      [8.422,-4.108,13.79],
    ],
    faces: [
      [3,1,2],
      [1,4,5],
      [5,4,0],
      [6,1,3],
      [4,1,6],
      [8,6,3],
      [6,8,7],
      [9,3,2],
      [3,9,8],
      [4,11,10],
      [10,0,4],
      [9,2,1],
      [1,12,9],
      [0,10,5],
      [13,5,10],
      [11,4,6],
      [6,7,11],
      [5,13,12],
      [12,1,5],
      [12,7,8],
      [8,9,12],
      [7,12,13],
      [10,11,13],
      [7,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.064,5.87],[-10.089,2.669]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.37,0.72],[4.45,6.11,0.58],[7.01,8.67,0.58],[9.57,11.24,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.6,
    sill: true,
    ledge: 3.61,
  },
  {
    line: [[7.438,-6.185],[9.389,-2.07]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.09,0.72],[5.17,7.41,0.58],[8.31,10.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-95-amsterdam",
  name: "Warmoesstraat 95 (Amsterdam)",
  description: "Warmoesstraat 95 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02768/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
