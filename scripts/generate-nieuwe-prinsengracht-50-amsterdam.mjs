// Nieuwe Prinsengracht 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182930",
  origin: [122344.07,486280.76],
  groundHeight: 44.152,
  groundSamplePoints: [[-2.479,9.048],[-1.283,9.404],[-3.675,8.693],[-2.778,10.055]],
  groundNapM: 1.162,
  parts: [
  {
    vertices: [
      [-4.489,7.046,-0.55],
      [0.294,8.468,-0.55],
      [4.152,-4.545,-0.55],
      [1.384,-5.366,-0.55],
      [2.8,-10.142,-0.55],
      [0.781,-10.739,-0.55],
      [-0.824,-5.324,-0.55],
      [-4.489,7.046,17.711],
      [-0.824,-5.324,14.277],
      [-0.824,-5.324,16.921],
      [1.337,-5.042,14.266],
      [1.337,-5.042,16.873],
      [1.384,-5.366,16.854],
      [1.384,-5.366,14.263],
      [4.152,-4.545,16.818],
      [0.294,8.468,17.65],
      [0.781,-10.739,14.219],
      [2.8,-10.142,14.211],
    ],
    faces: [
      [3,5,6],
      [6,0,1],
      [1,2,3],
      [5,3,4],
      [6,1,3],
      [8,0,6],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [13,3,2],
      [13,14,12],
      [14,13,2],
      [1,15,14],
      [14,2,1],
      [0,7,15],
      [15,1,0],
      [12,10,13],
      [10,12,11],
      [16,6,5],
      [6,16,8],
      [3,13,17],
      [17,4,3],
      [17,5,4],
      [5,17,16],
      [7,9,11],
      [14,15,11],
      [11,12,14],
      [7,11,15],
      [10,8,13],
      [16,17,13],
      [16,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.298,8.466],[-4.486,7.043]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.89,0.72],[4.97,7.3,0.58],[8.2,10.52,0.58],[11.42,13.74,0.58],[14.64,16.97,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.61,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-50-amsterdam",
  name: "Nieuwe Prinsengracht 50",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02393/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
