// Pand bij Burgemeester Cramergracht (197878) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197878",
  origin: [117380.0,487608.25],
  groundHeight: 43.815,
  groundSamplePoints: [[-2.775,0.741],[-2.435,2.023],[-3.115,-0.542],[-3.79,1.01]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [2.085,1.905,-0.55],
      [0.8,-2.94,-0.55],
      [-2.15,-2.16,-0.55],
      [-0.79,2.971,-0.55],
      [2.05,2.22,-0.55],
      [1.97,1.934,-0.55],
      [-2.15,-2.16,2.492],
      [0.8,-2.94,2.473],
      [2.05,2.22,2.463],
      [-0.79,2.971,2.482],
      [1.97,1.934,2.463],
      [2.085,1.905,2.463],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,2,1],
      [2,7,6],
      [3,9,8],
      [8,4,3],
      [9,3,2],
      [2,6,9],
      [4,8,10],
      [10,5,4],
      [5,10,11],
      [11,0,5],
      [0,11,1],
      [7,1,11],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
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
    storeys: [[0.53,1.8,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197878-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197878)",
  description: "De gevel aan de waterzijde is circa 5,31 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240925_0919_Track41_Sphere_00007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
