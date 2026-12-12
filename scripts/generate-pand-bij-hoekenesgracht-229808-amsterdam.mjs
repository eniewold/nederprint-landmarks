// Pand bij Hoekenesgracht (229808) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229808",
  origin: [114804.11,485887.17],
  groundHeight: 42.401,
  groundSamplePoints: [[2.233,0.699],[2.456,-0.014],[2.01,1.413],[3.235,1.013]],
  groundNapM: -0.589,
  parts: [
  {
    vertices: [
      [-1.387,1.121,-0.55],
      [0.499,1.711,-0.55],
      [1.391,-1.143,-0.55],
      [-0.494,-1.733,-0.55],
      [1.391,-1.143,2.705],
      [0.499,1.711,2.695],
      [-0.494,-1.733,2.717],
      [-1.387,1.121,2.707],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.391,-1.131],[0.498,1.724]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229808-amsterdam",
  name: "Pand bij Hoekenesgracht (229808)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241021_0921_Track92_Sphere_00059/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
