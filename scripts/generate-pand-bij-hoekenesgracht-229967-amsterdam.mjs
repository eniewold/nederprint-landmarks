// Pand bij Hoekenesgracht (229967) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229967",
  origin: [114820.6,485835.72],
  groundHeight: 42.457,
  groundSamplePoints: [[2.231,0.726],[2.463,0.015],[2.0,1.438],[3.23,1.051]],
  groundNapM: -0.533,
  parts: [
  {
    vertices: [
      [1.411,-1.126,-0.55],
      [-0.481,-1.742,-0.55],
      [-1.405,1.105,-0.55],
      [0.485,1.719,-0.55],
      [1.411,-1.126,2.637],
      [0.485,1.719,2.632],
      [-1.405,1.105,2.678],
      [-0.481,-1.742,2.683],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.41,-1.114],[0.485,1.732]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229967-amsterdam",
  name: "Pand bij Hoekenesgracht (229967)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241021_0921_Track91_Sphere_00052/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
