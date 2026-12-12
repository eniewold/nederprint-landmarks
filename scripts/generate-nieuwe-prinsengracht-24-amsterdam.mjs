// Nieuwe Prinsengracht 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170842",
  origin: [122217.38,486245.43],
  groundHeight: 44.093,
  groundSamplePoints: [[-2.033,6.924],[0.044,7.535],[-4.111,6.313],[-2.329,7.931]],
  groundNapM: 1.103,
  parts: [
  {
    vertices: [
      [-5.811,4.41,-0.55],
      [2.5,6.853,-0.55],
      [5.816,-4.393,-0.55],
      [-2.537,-6.854,-0.55],
      [-2.857,-5.755,-0.55],
      [5.49,-3.287,-0.55],
      [-5.811,4.41,16.025],
      [-2.857,-5.755,15.931],
      [-2.537,-6.854,12.625],
      [2.5,6.853,16.055],
      [5.49,-3.287,15.961],
      [5.816,-4.393,12.631],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,10],
      [10,5,1],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.503,6.85],[-5.808,4.407]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.59,0.58],[7.49,9.51,0.58],[10.41,12.43,0.58],[13.33,15.35,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.99,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-24-amsterdam",
  name: "Nieuwe Prinsengracht 24",
  description: "De gevel aan de waterzijde is circa 8,66 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00437/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
