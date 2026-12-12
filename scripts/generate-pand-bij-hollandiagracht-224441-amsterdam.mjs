// Pand bij Hollandiagracht (224441) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224441",
  origin: [129327.7,484660.77],
  groundHeight: 44.438,
  groundSamplePoints: [[2.212,2.519],[1.868,2.821],[2.555,2.217]],
  groundNapM: 1.448,
  parts: [
  {
    vertices: [
      [-0.632,-2.102,-0.55],
      [-2.006,-0.894,-0.55],
      [0.634,2.109,-0.55],
      [2.009,0.901,-0.55],
      [-0.632,-2.102,3.562],
      [2.009,0.901,3.605],
      [0.634,2.109,3.628],
      [-2.006,-0.894,3.585],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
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
    line: [[2.008,0.901],[0.633,2.109]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hollandiagracht-224441-amsterdam",
  name: "Pand bij Hollandiagracht (224441)",
  description: "De gevel aan de waterzijde is circa 1,83 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02812/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
