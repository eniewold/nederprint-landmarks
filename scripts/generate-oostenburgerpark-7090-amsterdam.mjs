// Oostenburgerpark 70–90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180779",
  origin: [123537.35,486858.76],
  groundHeight: 44.61,
  groundSamplePoints: [[3.363,6.539],[6.445,4.957],[0.28,8.122],[3.842,7.473]],
  groundNapM: 1.62,
  parts: [
  {
    vertices: [
      [3.419,-8.517,-0.55],
      [-8.909,-2.182,-0.55],
      [-3.422,8.503,-0.55],
      [8.907,2.171,-0.55],
      [-8.909,-2.182,14.945],
      [3.419,-8.517,14.945],
      [8.907,2.171,14.977],
      [-3.422,8.503,14.977],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.911,2.173],[-3.419,8.504]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.82,0.638],[4.01,5.83,0.638],[6.84,8.65,0.638],[9.66,11.47,0.638],[12.48,14.3,0.638]],
    depth: 0.41,
    arch: 0,
    crown: 14.94,
    sill: false,
    ledge: 3.34,
  },
  {
    line: [[-8.906,-2.181],[3.422,-8.515]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.82,0.638],[4.01,5.81,0.638],[6.82,8.63,0.638],[9.64,11.45,0.638],[12.46,14.27,0.638]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerpark-7090-amsterdam",
  name: "Oostenburgerpark 70–90 (Amsterdam)",
  description: "Oostenburgerpark 70–90 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track43_Sphere_00021/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001667?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
