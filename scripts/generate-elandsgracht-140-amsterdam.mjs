// Elandsgracht 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174554",
  origin: [120363.75,486928.08],
  groundHeight: 44.159,
  groundSamplePoints: [[2.966,-5.624],[3.92,-5.121],[2.012,-6.127],[3.455,-6.553]],
  groundNapM: 1.169,
  parts: [
  {
    vertices: [
      [4.245,-3.437,-0.55],
      [0.428,-5.448,-0.55],
      [-4.247,3.41,-0.55],
      [-0.432,5.423,-0.55],
      [-0.067,4.732,-0.55],
      [-3.776,2.516,-0.55],
      [-0.432,5.423,9.987],
      [-4.247,3.41,9.873],
      [-0.067,4.732,9.898],
      [-3.776,2.516,12.797],
      [-3.776,2.516,9.759],
      [0.428,-5.448,12.913],
      [4.245,-3.437,12.831],
      [-0.067,4.732,12.712],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [10,5,1],
      [10,11,9],
      [11,10,1],
      [10,2,5],
      [2,10,7],
      [12,1,0],
      [1,12,11],
      [10,9,8],
      [13,8,9],
      [8,13,12],
      [0,4,8],
      [8,12,0],
      [6,7,8],
      [10,8,7],
      [9,11,12],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.428,-5.436],[4.244,-3.424]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.19,0.65],[7.2,9.18,0.65],[10.19,12.17,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.81,
    sill: false,
    ledge: 3.54,
  },
  {
    line: [[-0.433,5.436],[-4.248,3.422]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.06,0.72],[4.25,6.22,0.65],[7.23,9.19,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-140-amsterdam",
  name: "Elandsgracht 140 (Amsterdam)",
  description: "Elandsgracht 140 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track04_Sphere_00185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
