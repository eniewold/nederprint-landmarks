// Nieuwe Prinsengracht 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181839",
  origin: [122173.87,486292.01],
  groundHeight: 43.519,
  groundSamplePoints: [[2.452,-8.226],[3.537,-7.91],[1.367,-8.542],[2.159,-7.218]],
  groundNapM: 0.529,
  parts: [
  {
    vertices: [
      [-0.391,-6.551,-0.55],
      [-3.886,5.458,-0.55],
      [0.205,6.608,-0.55],
      [0.805,4.621,-0.55],
      [0.89,4.647,-0.55],
      [3.949,-5.288,-0.55],
      [-2.112,5.957,-0.55],
      [1.636,-5.961,-0.55],
      [0.805,4.621,10.841],
      [0.205,6.608,10.8],
      [0.89,4.647,10.72],
      [-2.112,5.957,14.065],
      [3.949,-5.288,10.847],
      [1.636,-5.961,14.117],
      [-0.391,-6.551,10.39],
      [-3.886,5.458,10.814],
    ],
    faces: [
      [3,1,6],
      [6,2,3],
      [3,4,5],
      [1,3,0],
      [7,3,5],
      [0,3,7],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [6,11,9],
      [9,2,6],
      [4,10,5],
      [12,5,10],
      [12,7,5],
      [7,12,13],
      [14,0,7],
      [7,13,14],
      [1,15,6],
      [11,6,15],
      [14,1,0],
      [1,14,15],
      [8,9,11],
      [12,10,8],
      [11,13,8],
      [12,8,13],
      [15,14,13],
      [13,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.389,-6.553],[3.952,-5.29]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.47,0.72],[5.55,7.89,0.58],[8.61,10.95,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.5,
    sill: true,
    ledge: 4.71,
    top: {"center":2.26,"width":3.44,"peak":16.43,"eave":11.35,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-45-amsterdam",
  name: "Nieuwe Prinsengracht 45",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met halsgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00466/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
