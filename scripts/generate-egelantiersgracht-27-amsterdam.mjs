// Egelantiersgracht 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174976",
  origin: [120680.95,487708.34],
  groundHeight: 43.213,
  groundSamplePoints: [[-2.683,7.47],[-1.398,7.939],[-3.968,7.002],[-3.043,8.457]],
  groundNapM: 0.223,
  parts: [
  {
    vertices: [
      [4.745,-5.374,-0.55],
      [-0.263,-7.131,-0.55],
      [-4.789,5.273,-0.55],
      [0.35,7.147,-0.55],
      [4.405,-4.404,-0.55],
      [-0.57,-6.289,-0.55],
      [-4.255,3.811,-0.55],
      [0.877,5.647,-0.55],
      [1.778,3.08,-0.55],
      [-3.328,1.27,-0.55],
      [4.745,-5.374,2.631],
      [4.405,-4.404,3.319],
      [-4.789,5.273,12.329],
      [-4.255,3.811,14.546],
      [0.35,7.147,12.297],
      [-0.263,-7.131,2.318],
      [-0.57,-6.289,2.917],
      [0.877,5.647,14.561],
      [-3.328,1.27,11.647],
      [-0.57,-6.289,11.644],
      [4.405,-4.404,11.643],
      [1.778,3.08,11.646],
    ],
    faces: [
      [7,2,3],
      [9,7,8],
      [5,4,0],
      [0,1,5],
      [7,9,6],
      [2,7,6],
      [9,4,5],
      [4,9,8],
      [4,11,10],
      [10,0,4],
      [12,2,6],
      [6,13,12],
      [2,12,14],
      [14,3,2],
      [15,1,0],
      [0,10,15],
      [15,5,1],
      [5,15,16],
      [3,14,7],
      [17,7,14],
      [18,6,9],
      [6,18,13],
      [16,9,5],
      [16,19,18],
      [9,16,18],
      [19,16,11],
      [11,20,19],
      [7,17,21],
      [21,8,7],
      [8,21,11],
      [11,4,8],
      [20,11,21],
      [12,13,14],
      [17,14,13],
      [15,10,16],
      [11,16,10],
      [18,21,17],
      [17,13,18],
      [18,19,20],
      [20,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.349,7.139],[-4.79,5.265]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.73,3.27,0.72],[3.98,6.02,0.65],[7.03,9.06,0.65],[10.07,12.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.03,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-27-amsterdam",
  name: "Egelantiersgracht 27",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01201/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
