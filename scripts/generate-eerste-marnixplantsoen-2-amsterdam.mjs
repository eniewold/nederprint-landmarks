// Eerste Marnixplantsoen 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173375",
  origin: [120492.05,488276.82],
  groundHeight: 44.481,
  groundSamplePoints: [[-2.329,2.025],[-2.894,1.376],[-1.764,2.675],[-3.121,2.714]],
  groundNapM: 1.491,
  parts: [
  {
    vertices: [
      [-0.18,2.439,-0.55],
      [2.44,0.159,-0.55],
      [0.178,-2.44,-0.55],
      [-2.44,-0.16,-0.55],
      [0.178,-2.44,3.041],
      [2.44,0.159,2.987],
      [-2.44,-0.16,3.074],
      [-0.18,2.439,3.02],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.18,2.439],[-2.44,-0.16]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-marnixplantsoen-2-amsterdam",
  name: "Eerste Marnixplantsoen 2",
  description: "De gevel aan de waterzijde is circa 3,44 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track09_Sphere_00004/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
