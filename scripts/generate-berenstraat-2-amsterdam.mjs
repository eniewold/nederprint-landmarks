// Berenstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174615",
  origin: [120739.52,487069.58],
  groundHeight: 44.157,
  groundSamplePoints: [[-0.199,-3.861],[-1.566,-3.779],[1.169,-3.943],[-0.262,-4.909]],
  groundNapM: 1.167,
  parts: [
  {
    vertices: [
      [2.618,-2.662,-0.55],
      [-2.852,-2.333,-0.55],
      [-2.532,2.859,-0.55],
      [1.817,2.379,-0.55],
      [2.904,1.952,-0.55],
      [2.792,0.146,-0.55],
      [-2.682,0.418,-0.55],
      [2.618,-2.662,9.441],
      [2.792,0.146,12.23],
      [-2.682,0.418,12.298],
      [-2.852,-2.333,9.566],
      [-2.532,2.859,10.062],
      [2.904,1.952,10.576],
      [1.817,2.379,10.249],
    ],
    faces: [
      [3,4,5],
      [6,0,1],
      [6,2,3],
      [0,6,5],
      [5,6,3],
      [5,8,7],
      [7,0,5],
      [10,6,1],
      [6,10,9],
      [11,2,6],
      [6,9,11],
      [7,1,0],
      [1,7,10],
      [3,13,4],
      [12,4,13],
      [4,12,5],
      [8,5,12],
      [2,11,3],
      [13,3,11],
      [8,9,7],
      [10,7,9],
      [8,12,13],
      [11,9,13],
      [8,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.853,-2.349],[2.617,-2.677]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.57,0.591],[4.65,6.52,0.58],[7.42,9.3,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.94,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "berenstraat-2-amsterdam",
  name: "Berenstraat 2 (Amsterdam)",
  description: "Berenstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00055/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002516?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
