// Pand 12180689 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180689",
  origin: [123158.84,486770.79],
  groundHeight: 45.904,
  groundSamplePoints: [[-1.639,-2.813],[-2.54,-2.287],[-0.739,-3.338],[-2.168,-3.72]],
  groundNapM: 2.914,
  parts: [
  {
    vertices: [
      [0.838,-2.698,-0.55],
      [-2.763,-0.597,-0.55],
      [-0.843,2.696,-0.55],
      [2.755,0.597,-0.55],
      [-2.763,-0.597,3.329],
      [0.838,-2.698,3.411],
      [2.755,0.597,3.322],
      [-0.843,2.696,3.24],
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
    line: [[-2.76,-0.596],[0.842,-2.697]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.66,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180689-amsterdam",
  name: "Pand 12180689 (Amsterdam)",
  description: "Pand 12180689 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00027/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
