// Damstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179180",
  origin: [121441.12,487264.92],
  groundHeight: 44.701,
  groundSamplePoints: [[2.275,4.377],[1.43,4.809],[3.12,3.944],[2.754,5.311]],
  groundNapM: 1.711,
  parts: [
  {
    vertices: [
      [-0.033,4.029,-0.55],
      [3.347,2.299,-0.55],
      [0.024,-4.065,-0.55],
      [-3.349,-2.319,-0.55],
      [3.347,2.299,14.346],
      [-0.033,4.029,14.266],
      [0.024,-4.065,14.361],
      [-3.349,-2.319,14.281],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.35,2.31],[-0.03,4.04]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,7.27,0.58],[8.17,10.44,0.58],[11.34,13.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.25,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-12-amsterdam",
  name: "Damstraat 12 (Amsterdam)",
  description: "Damstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track25_Sphere_00025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
