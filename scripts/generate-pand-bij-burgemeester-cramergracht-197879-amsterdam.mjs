// Pand bij Burgemeester Cramergracht (197879) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197879",
  origin: [117377.71,487599.56],
  groundHeight: 43.629,
  groundSamplePoints: [[-2.785,0.741],[-2.445,2.023],[-3.125,-0.542],[-3.8,1.01]],
  groundNapM: 0.639,
  parts: [
  {
    vertices: [
      [-0.8,2.971,-0.55],
      [2.15,2.191,-0.55],
      [0.791,-2.94,-0.55],
      [-2.16,-2.16,-0.55],
      [-0.8,2.971,2.582],
      [2.15,2.191,2.583],
      [0.791,-2.94,2.567],
      [-2.16,-2.16,2.566],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,1],
      [5,1,4],
      [1,5,6],
      [6,2,1],
      [7,0,3],
      [0,7,4],
      [7,3,2],
      [2,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.8,2.96],[-2.16,-2.17]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197879-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197879)",
  description: "De gevel aan de waterzijde is circa 5,31 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240925_0919_Track41_Sphere_00005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
