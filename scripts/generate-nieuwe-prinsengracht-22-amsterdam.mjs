// Nieuwe Prinsengracht 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183085",
  origin: [122209.07,486242.99],
  groundHeight: 44.14,
  groundSamplePoints: [[-2.026,6.923],[0.048,7.532],[-4.099,6.313],[-2.322,7.93]],
  groundNapM: 1.15,
  parts: [
  {
    vertices: [
      [-5.795,4.41,-0.55],
      [2.499,6.85,-0.55],
      [5.773,-4.414,-0.55],
      [-2.502,-6.854,-0.55],
      [2.499,6.85,15.951],
      [-5.795,4.41,15.988],
      [5.773,-4.414,15.884],
      [-2.502,-6.854,15.921],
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
    line: [[2.502,6.847],[-5.792,4.408]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.55,0.58],[7.45,9.46,0.58],[10.36,12.37,0.58],[13.27,15.28,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.92,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-22-amsterdam",
  name: "Nieuwe Prinsengracht 22",
  description: "De gevel aan de waterzijde is circa 8,65 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00435/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
