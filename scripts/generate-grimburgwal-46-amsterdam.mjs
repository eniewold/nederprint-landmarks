// Grimburgwal 4–6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179478",
  origin: [121374.9,486938.08],
  groundHeight: 43.761,
  groundSamplePoints: [[3.663,-0.235],[3.276,-1.997],[4.05,1.528],[4.689,-0.46]],
  groundNapM: 0.771,
  parts: [
  {
    vertices: [
      [3.116,3.569,-0.55],
      [1.567,-3.481,-0.55],
      [-2.97,-3.694,-0.55],
      [-1.748,3.401,-0.55],
      [1.113,3.5,-0.55],
      [-0.279,-3.568,-0.55],
      [1.113,3.5,12.678],
      [-1.748,3.401,8.785],
      [-0.279,-3.568,12.509],
      [1.567,-3.481,10.068],
      [-2.97,-3.694,8.855],
      [3.116,3.569,10.021],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [7,3,2],
      [2,10,7],
      [0,11,1],
      [9,1,11],
      [4,6,11],
      [11,0,4],
      [7,10,8],
      [8,6,7],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.57,-3.47],[3.119,3.58]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.07,0.58],[7.97,10.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.71,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "grimburgwal-46-amsterdam",
  name: "Grimburgwal 4–6",
  description: "De gevel aan de waterzijde is circa 7,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01340/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
