// Elandsgracht 134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174555",
  origin: [120367.03,486931.05],
  groundHeight: 44.087,
  groundSamplePoints: [[3.478,-6.594],[2.536,-7.091],[4.42,-6.097],[3.968,-7.523]],
  groundNapM: 1.097,
  parts: [
  {
    vertices: [
      [4.732,-4.417,-0.55],
      [0.965,-6.406,-0.55],
      [-4.74,4.4,-0.55],
      [-0.973,6.389,-0.55],
      [0.965,-6.406,11.817],
      [4.732,-4.417,11.933],
      [-0.973,6.389,11.866],
      [-4.74,4.4,11.751],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.964,-6.394],[4.732,-4.406]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.29,0.72],[5.37,7.82,0.58],[8.72,11.16,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.8,
    sill: true,
    ledge: 4.81,
  },
  {
    line: [[-0.973,6.401],[-4.74,4.412]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.27,0.72],[5.35,7.77,0.58],[8.67,11.1,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-134-amsterdam",
  name: "Elandsgracht 134 (Amsterdam)",
  description: "Elandsgracht 134 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track04_Sphere_00185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
