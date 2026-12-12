// Veemarkt 38–42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151619",
  origin: [124176.19,486764.56],
  groundHeight: 43.965,
  groundSamplePoints: [[-15.858,-0.146],[-15.933,7.837],[-15.783,-8.128],[-16.908,-0.155]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [-14.658,15.842,-0.55],
      [14.338,16.12,-0.55],
      [14.65,-15.811,-0.55],
      [-14.358,-16.089,-0.55],
      [14.338,16.12,7.926],
      [-14.658,15.842,7.935],
      [14.65,-15.811,7.932],
      [-14.358,-16.089,7.94],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-14.658,15.832],[-14.358,-16.098]],
    margin: 0.24,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,3.67,0.72],[4.86,7.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.9,
    sill: false,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-3842-amsterdam",
  name: "Veemarkt 38–42",
  description: "De gevel aan de waterzijde is circa 31,93 m breed met een uitstekende daklijst. Het model heeft 11 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001698/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
