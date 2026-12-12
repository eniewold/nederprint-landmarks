// August Vermeylenstraat 38–40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080047",
  origin: [117289.16,487336.7],
  groundHeight: 42.571,
  groundSamplePoints: [[2.127,8.073],[-2.133,-8.073]],
  groundNapM: -0.419,
  parts: [
  {
    vertices: [
      [3.044,-8.031,-0.55],
      [-6.62,-5.481,-0.55],
      [-3.048,8.054,-0.55],
      [6.616,5.505,-0.55],
      [-6.62,-5.481,7.693],
      [3.044,-8.031,7.739],
      [6.616,5.505,7.721],
      [-3.048,8.054,7.675],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.049,8.043],[-6.621,-5.493]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.55,0.72],[4.74,7.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.64,
    sill: false,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "august-vermeylenstraat-3840-amsterdam",
  name: "August Vermeylenstraat 38–40",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000893/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
