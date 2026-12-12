// Jacob Catskade 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159977",
  origin: [120311.53,488344.14],
  groundHeight: 43.82,
  groundSamplePoints: [[2.766,-7.209],[3.932,-6.76],[1.599,-7.658],[3.143,-8.189]],
  groundNapM: 0.83,
  parts: [
  {
    vertices: [
      [-4.618,5.048,-0.55],
      [0.049,6.844,-0.55],
      [4.614,-5.051,-0.55],
      [-0.053,-6.846,-0.55],
      [4.176,-3.91,-0.55],
      [-0.49,-5.708,-0.55],
      [-4.618,5.048,14.447],
      [-0.49,-5.708,14.965],
      [-0.053,-6.846,12.596],
      [0.049,6.844,14.427],
      [4.614,-5.051,12.572],
      [2.472,-5.238,13.734],
      [2.472,-5.238,14.982],
      [0.381,-5.372,14.961],
      [4.019,-3.97,14.946],
      [4.176,-3.91,14.945],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [2,5,4],
      [0,4,5],
      [6,0,5],
      [5,7,6],
      [8,5,3],
      [5,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [11,12,13],
      [12,11,14],
      [4,15,10],
      [10,2,4],
      [1,9,4],
      [15,4,9],
      [10,15,14],
      [8,13,7],
      [11,8,10],
      [10,14,11],
      [13,8,11],
      [13,12,14],
      [6,7,13],
      [15,9,14],
      [6,13,9],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.052,-6.847],[4.614,-5.051]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.99,0.72],[4.77,6.89,0.58],[7.83,9.95,0.58],[10.61,12.73,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.56,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-24-amsterdam",
  name: "Jacob Catskade 24",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02093/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
