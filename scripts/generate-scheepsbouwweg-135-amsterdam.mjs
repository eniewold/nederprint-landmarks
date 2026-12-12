// Scheepsbouwweg 135 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249147",
  origin: [121797.44,491067.67],
  groundHeight: 44.239,
  groundSamplePoints: [[7.532,-2.087],[7.232,-3.169],[7.831,-1.006],[6.52,-1.807]],
  groundNapM: 1.249,
  parts: [
  {
    vertices: [
      [-4.61,3.618,-0.55],
      [5.818,0.732,-0.55],
      [4.62,-3.595,-0.55],
      [-5.811,-0.705,-0.55],
      [-2.854,3.132,-0.55],
      [-2.984,-1.489,-0.55],
      [-2.854,3.132,3.614],
      [-4.61,3.618,3.645],
      [5.818,0.732,7.001],
      [-2.854,3.132,6.9],
      [-5.811,-0.705,3.631],
      [-2.984,-1.489,3.582],
      [-2.984,-1.489,6.951],
      [4.62,-3.595,7.039],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,6],
      [6,4,0],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [11,3,5],
      [3,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,2],
      [13,2,8],
      [10,0,3],
      [0,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.62,-3.611],[5.817,0.716]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.97,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-135-amsterdam",
  name: "Scheepsbouwweg 135",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01400/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
