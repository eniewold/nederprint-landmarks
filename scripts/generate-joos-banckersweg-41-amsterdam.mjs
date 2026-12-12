// Joos Banckersweg 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012191767",
  origin: [118871.88,487794.48],
  groundHeight: 42.884,
  groundSamplePoints: [[0.918,-4.781],[3.445,0.667]],
  groundNapM: -0.106,
  parts: [
  {
    vertices: [
      [-2.791,3.022,-0.55],
      [1.459,3.861,-0.55],
      [2.779,-3.048,-0.55],
      [-1.46,-3.879,-0.55],
      [1.459,3.861,3.989],
      [-2.791,3.022,3.935],
      [2.779,-3.048,3.985],
      [-1.46,-3.879,3.932],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-2.791,3.029],[-1.461,-3.871]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.9,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.459,3.869],[-2.791,3.029]],
    margin: 0.35,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.27,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "joos-banckersweg-41-amsterdam",
  name: "Joos Banckersweg 41",
  description: "De gevel aan de waterzijde is circa 7,03 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_12_21_54_00026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
