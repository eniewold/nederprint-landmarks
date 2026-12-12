// Pand bij Singelgracht (195672) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012195672",
  origin: [120367.94,486429.48],
  groundHeight: 43.551,
  groundSamplePoints: [[2.939,0.065],[2.954,-0.416],[2.924,0.547],[3.988,0.098]],
  groundNapM: 0.561,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.616,0.938,-0.55],
      [1.56,0.983,-0.55],
      [1.607,-0.519,-0.55],
      [1.5,-0.551,-0.55],
      [1.569,-0.945,-0.55],
      [-1.555,-0.989,-0.55],
      [1.56,0.983,3.27],
      [-1.616,0.938,3.248],
      [-1.555,-0.989,3.246],
      [1.607,-0.519,3.268],
      [1.5,-0.551,3.268],
      [1.569,-0.945,3.268],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [2,10,3],
      [10,2,9],
      [8,5,4],
      [4,11,8],
      [3,10,11],
      [11,4,3],
      [7,8,10],
      [9,6,10],
      [11,10,8],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.62,-0.941],[1.559,0.986]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-195672-amsterdam",
  name: "Pand bij Singelgracht (195672)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00126/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
