// Admiralengracht 255–261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083874",
  origin: [118809.23,487249.27],
  groundHeight: 43.435,
  groundSamplePoints: [[6.509,1.158],[5.894,4.604],[7.125,-2.287],[7.543,1.343]],
  groundNapM: 0.445,
  parts: [
  {
    vertices: [
      [6.412,-5.977,-0.55],
      [-3.952,-7.82,-0.55],
      [-6.4,5.965,-0.55],
      [3.949,7.805,-0.55],
      [-3.952,-7.82,12.804],
      [6.412,-5.977,12.982],
      [3.949,7.805,12.957],
      [-6.4,5.965,12.78],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[6.411,-5.97],[3.949,7.812]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.24,0.65],[7.25,9.26,0.65],[10.27,12.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.92,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-255261-amsterdam",
  name: "Admiralengracht 255–261",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00365/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
