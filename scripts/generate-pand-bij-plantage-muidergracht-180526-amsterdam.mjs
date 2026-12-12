// Pand bij Plantage Muidergracht (180526) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180526",
  origin: [123263.37,486523.17],
  groundHeight: 43.996,
  groundSamplePoints: [[4.215,-1.849],[4.651,-0.791],[3.779,-2.908],[5.186,-2.249]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [3.971,0.719,-0.55],
      [2.092,-3.454,-0.55],
      [-3.972,-0.758,-0.55],
      [-2.066,3.467,-0.55],
      [2.092,-3.454,2.8],
      [3.971,0.719,2.723],
      [-2.066,3.467,2.727],
      [-3.972,-0.758,2.805],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.095,-3.452],[3.839,0.782]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-180526-amsterdam",
  name: "Pand bij Plantage Muidergracht (180526)",
  description: "De gevel aan de waterzijde is circa 4,58 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000813/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
