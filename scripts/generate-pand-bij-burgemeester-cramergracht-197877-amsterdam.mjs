// Pand bij Burgemeester Cramergracht (197877) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197877",
  origin: [117382.31,487616.96],
  groundHeight: 43.565,
  groundSamplePoints: [[-2.775,0.741],[-2.435,2.023],[-3.115,-0.542],[-3.79,1.01]],
  groundNapM: 0.575,
  parts: [
  {
    vertices: [
      [0.8,-2.939,-0.55],
      [-2.15,-2.159,-0.55],
      [-0.789,2.97,-0.55],
      [2.15,2.19,-0.55],
      [-2.15,-2.159,2.734],
      [0.8,-2.939,2.684],
      [2.15,2.19,2.65],
      [-0.789,2.97,2.7],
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
    line: [[-0.79,2.96],[-2.15,-2.17]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197877-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197877)",
  description: "De gevel aan de waterzijde is circa 5,31 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240925_0919_Track41_Sphere_00009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
