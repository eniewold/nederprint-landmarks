// Jacob Catskade 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152967",
  origin: [120298.09,488253.82],
  groundHeight: 43.356,
  groundSamplePoints: [[-2.682,7.087],[-1.302,7.615],[-4.062,6.559],[-3.057,8.068]],
  groundNapM: 0.366,
  parts: [
  {
    vertices: [
      [-4.96,4.771,-0.55],
      [0.56,6.883,-0.55],
      [4.985,-4.72,-0.55],
      [-0.621,-6.86,-0.55],
      [0.56,6.883,16.135],
      [-4.96,4.771,16.14],
      [4.985,-4.72,15.297],
      [-0.621,-6.86,15.303],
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
    line: [[0.561,6.882],[-4.96,4.77]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.46,3.76,0.72],[4.75,7.54,0.65],[8.55,11.35,0.65],[12.36,15.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.08,
    sill: false,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-31-amsterdam",
  name: "Jacob Catskade 31",
  description: "De gevel aan de waterzijde is circa 5,91 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00330/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
