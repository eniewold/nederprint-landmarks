// Jacob Catskade 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163984",
  origin: [120316.2,488345.93],
  groundHeight: 43.897,
  groundSamplePoints: [[2.762,-7.203],[1.596,-7.652],[3.929,-6.754],[3.14,-8.183]],
  groundNapM: 0.907,
  parts: [
  {
    vertices: [
      [-4.621,5.054,-0.55],
      [0.045,6.849,-0.55],
      [4.611,-5.043,-0.55],
      [-0.056,-6.84,-0.55],
      [-0.48,-5.736,-0.55],
      [4.218,-4.022,-0.55],
      [-4.621,5.054,14.489],
      [-0.48,-5.736,14.974],
      [0.045,6.849,14.51],
      [-0.056,-6.84,12.582],
      [4.611,-5.043,12.612],
      [2.23,-5.662,13.158],
      [2.23,-5.662,15.022],
      [0.556,-5.339,14.979],
      [4.218,-4.022,14.825],
      [4.218,-4.022,14.998],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [9,4,3],
      [4,9,7],
      [9,3,2],
      [2,10,9],
      [11,12,13],
      [12,11,14],
      [14,15,12],
      [5,14,10],
      [10,2,5],
      [1,8,5],
      [14,5,8],
      [15,14,8],
      [10,14,11],
      [9,13,7],
      [9,10,11],
      [13,9,11],
      [13,12,15],
      [6,7,13],
      [15,8,13],
      [6,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.056,-6.841],[4.611,-5.045]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.72,0.72],[4.8,6.93,0.58],[7.83,9.95,0.58],[10.85,12.98,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.62,
    sill: true,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-22-amsterdam",
  name: "Jacob Catskade 22",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02094/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
