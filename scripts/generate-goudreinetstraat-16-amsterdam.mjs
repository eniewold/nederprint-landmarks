// Goudreinetstraat 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136629",
  origin: [121886.84,491516.05],
  groundHeight: 44.392,
  groundSamplePoints: [[4.827,-1.331],[5.16,-0.126],[4.496,-2.536],[5.84,-1.609]],
  groundNapM: 1.402,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.854,3.392,-0.55],
      [4.19,1.452,-0.55],
      [2.862,-3.367,-0.55],
      [-4.181,-1.43,-0.55],
      [4.19,1.452,7.06],
      [-2.854,3.392,7.04],
      [2.862,-3.367,7.071],
      [-4.181,-1.43,7.05],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.862,-3.382],[4.19,1.438]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.24,0.72],[4.43,6.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.02,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-16-amsterdam",
  name: "Goudreinetstraat 16",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00220/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
