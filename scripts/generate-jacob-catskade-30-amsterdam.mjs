// Jacob Catskade 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162113",
  origin: [120297.59,488338.77],
  groundHeight: 43.66,
  groundSamplePoints: [[2.767,-7.203],[1.626,-7.642],[3.908,-6.764],[3.144,-8.183]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [-4.566,5.073,-0.55],
      [-0.002,6.83,-0.55],
      [4.563,-5.065,-0.55],
      [-0.001,-6.821,-0.55],
      [4.116,-3.898,-0.55],
      [2.227,-5.964,-0.55],
      [-0.002,6.83,14.444],
      [-4.566,5.073,14.483],
      [4.116,-3.898,15.01],
      [1.965,-5.79,15.081],
      [1.965,-5.79,13.179],
      [3.872,-4.112,15.018],
      [4.116,-3.898,15.254],
      [-0.001,-6.821,15.112],
      [4.563,-5.065,12.463],
      [2.227,-5.964,12.596],
      [2.227,-5.964,15.092],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [0,7,6],
      [6,1,0],
      [1,6,4],
      [8,4,6],
      [9,10,11],
      [8,11,12],
      [7,0,3],
      [3,13,7],
      [8,12,14],
      [2,4,14],
      [8,14,4],
      [14,5,2],
      [5,14,15],
      [15,3,5],
      [15,16,13],
      [3,15,13],
      [10,9,16],
      [16,15,10],
      [6,7,11],
      [11,8,6],
      [13,16,9],
      [11,7,9],
      [13,9,7],
      [10,15,14],
      [14,12,11],
      [11,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.0,-6.821],[4.564,-5.065]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.41,3.61,0.72],[4.54,6.67,0.58],[7.57,9.7,0.58],[10.6,12.74,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.66,
    sill: true,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-30-amsterdam",
  name: "Jacob Catskade 30",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02090/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
