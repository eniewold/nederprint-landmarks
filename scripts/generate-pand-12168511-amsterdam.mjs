// Pand 12168511 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168511",
  origin: [120293.37,487750.81],
  groundHeight: 44.186,
  groundSamplePoints: [[-1.143,-2.883],[0.239,-3.432],[-2.524,-2.335],[-1.53,-3.859]],
  groundNapM: 1.196,
  parts: [
  {
    vertices: [
      [2.194,-2.555,-0.55],
      [-3.316,-0.32,-0.55],
      [-2.12,2.717,-0.55],
      [3.41,0.521,-0.55],
      [-3.316,-0.32,3.393],
      [2.194,-2.555,3.314],
      [3.41,0.521,3.216],
      [-2.12,2.717,3.296],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-3.408,-0.532],[2.118,-2.725]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.65,0.629]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.406,0.532],[-2.125,2.727]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.629]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.118,-2.725],[3.406,0.532]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168511-amsterdam",
  name: "Pand 12168511 (Amsterdam)",
  description: "Pand 12168511 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00047/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
