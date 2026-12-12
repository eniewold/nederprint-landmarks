// Utrechtsestraat 117 · pand 182593 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182593",
  origin: [121755.27,486147.57],
  groundHeight: 45.407,
  groundSamplePoints: [[-0.945,3.223],[-1.976,-1.63]],
  groundNapM: 2.417,
  parts: [
  {
    vertices: [
      [1.537,-1.643,-0.55],
      [-0.397,-2.212,-0.55],
      [-1.53,1.645,-0.55],
      [0.403,2.212,-0.55],
      [1.537,-1.643,3.188],
      [0.403,2.212,2.943],
      [-1.53,1.645,2.956],
      [-0.397,-2.212,3.201],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.531,1.644],[-0.397,-2.214]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.33,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.536,-1.645],[0.402,2.212]],
    margin: 0.32,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.32,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-117-12182593-amsterdam",
  name: "Utrechtsestraat 117 · pand 182593",
  description: "De gevel aan de waterzijde is circa 4,02 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01169/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
