// Pand bij Hugo de Grootgracht (214118) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012214118",
  origin: [119834.85,487287.15],
  groundHeight: 42.972,
  groundSamplePoints: [[-0.956,2.962],[1.954,3.902],[-3.866,2.021]],
  groundNapM: -0.018,
  parts: [
  {
    vertices: [
      [6.364,0.204,-0.55],
      [-5.276,-3.557,-0.55],
      [-6.36,-0.208,-0.55],
      [5.28,3.556,-0.55],
      [-5.276,-3.557,3.058],
      [6.364,0.204,3.066],
      [5.28,3.556,3.07],
      [-6.36,-0.208,3.062],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.279,3.558],[-6.361,-0.204]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hugo-de-grootgracht-214118-amsterdam",
  name: "Pand bij Hugo de Grootgracht (214118)",
  description: "De gevel aan de waterzijde is circa 12,23 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000869/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
