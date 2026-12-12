// Pand bij Albardagracht (232904) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012232904",
  origin: [115128.99,488149.38],
  groundHeight: 42.047,
  groundSamplePoints: [[-0.035,2.694],[-0.858,2.682],[0.787,2.707],[-0.051,3.744]],
  groundNapM: -0.943,
  parts: [
  {
    vertices: [
      [-1.657,1.325,-0.55],
      [1.634,1.373,-0.55],
      [1.664,-1.306,-0.55],
      [-1.627,-1.357,-0.55],
      [1.634,1.373,2.711],
      [-1.657,1.325,2.741],
      [1.664,-1.306,2.688],
      [-1.627,-1.357,2.718],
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
    line: [[1.63,1.369],[-1.66,1.32]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-albardagracht-232904-amsterdam",
  name: "Pand bij Albardagracht (232904)",
  description: "De gevel aan de waterzijde is circa 3,29 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01267/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
