// Pand bij Polygoongracht (248109) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248109",
  origin: [128800.1,485362.03],
  groundHeight: 44.569,
  groundSamplePoints: [[-1.883,-2.14],[-2.271,-1.798],[-1.494,-2.482],[-2.576,-2.928]],
  groundNapM: 1.579,
  parts: [
  {
    vertices: [
      [0.205,1.807,-0.55],
      [1.769,0.439,-0.55],
      [-0.213,-1.814,-0.55],
      [-1.768,-0.446,-0.55],
      [1.769,0.439,2.722],
      [0.205,1.807,2.517],
      [-0.213,-1.814,2.785],
      [-1.768,-0.446,2.58],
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
    line: [[-1.768,-0.442],[-0.213,-1.811]],
    margin: 0.17,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248109-amsterdam",
  name: "Pand bij Polygoongracht (248109)",
  description: "De gevel aan de waterzijde is circa 2,07 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000613/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
