// Pand bij Plantage Muidergracht (170870) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170870",
  origin: [123255.56,486546.97],
  groundHeight: 43.906,
  groundSamplePoints: [[3.984,-4.367],[4.302,-3.669],[3.666,-5.066],[4.939,-4.802]],
  groundNapM: 0.916,
  parts: [
  {
    vertices: [
      [2.406,0.225,-0.55],
      [3.293,-0.186,-0.55],
      [2.478,-2.016,-0.55],
      [3.388,-2.413,-0.55],
      [2.115,-5.207,-0.55],
      [-4.252,-2.325,-0.55],
      [-0.584,5.959,-0.55],
      [2.171,4.688,-0.55],
      [1.405,2.856,-0.55],
      [3.226,2.032,-0.55],
      [3.293,-0.186,2.601],
      [2.406,0.225,2.623],
      [2.478,-2.016,2.61],
      [2.115,-5.207,2.601],
      [3.388,-2.413,2.587],
      [-4.252,-2.325,2.758],
      [-0.584,5.959,2.72],
      [3.226,2.032,2.614],
      [1.405,2.856,2.659],
      [2.171,4.688,2.652],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [8,5,6],
      [6,7,8],
      [8,9,0],
      [5,2,4],
      [0,5,8],
      [5,0,2],
      [0,11,10],
      [10,1,0],
      [1,10,2],
      [12,2,10],
      [3,14,4],
      [13,4,14],
      [2,12,14],
      [14,3,2],
      [13,5,4],
      [5,13,15],
      [16,6,5],
      [5,15,16],
      [9,17,0],
      [11,0,17],
      [8,18,17],
      [17,9,8],
      [7,19,8],
      [18,8,19],
      [6,16,19],
      [19,7,6],
      [11,17,18],
      [12,10,11],
      [13,14,12],
      [16,15,18],
      [18,19,16],
      [12,11,15],
      [13,12,15],
      [18,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.119,-5.205],[2.175,4.69]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-170870-amsterdam",
  name: "Pand bij Plantage Muidergracht (170870)",
  description: "De gevel aan de waterzijde is circa 9,9 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000810/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
