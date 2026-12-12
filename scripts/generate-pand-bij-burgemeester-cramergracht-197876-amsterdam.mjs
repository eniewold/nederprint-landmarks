// Pand bij Burgemeester Cramergracht (197876) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197876",
  origin: [117384.62,487625.67],
  groundHeight: 43.635,
  groundSamplePoints: [[-2.785,0.731],[-2.445,2.013],[-3.125,-0.552],[-3.8,1.0]],
  groundNapM: 0.645,
  parts: [
  {
    vertices: [
      [-0.799,2.961,-0.55],
      [2.151,2.181,-0.55],
      [0.79,-2.949,-0.55],
      [-2.16,-2.169,-0.55],
      [2.151,2.181,2.561],
      [-0.799,2.961,2.611],
      [0.79,-2.949,2.551],
      [-2.16,-2.169,2.601],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.8,2.95],[-2.16,-2.18]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197876-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197876)",
  description: "De gevel aan de waterzijde is circa 5,31 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240925_0919_Track41_Sphere_00011/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
