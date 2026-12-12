// Scheepsbouwweg 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249154",
  origin: [121804.66,491093.67],
  groundHeight: 44.218,
  groundSamplePoints: [[7.503,-2.085],[7.803,-0.999],[7.202,-3.171],[6.491,-1.805]],
  groundNapM: 1.228,
  parts: [
  {
    vertices: [
      [-4.604,3.619,-0.55],
      [5.79,0.742,-0.55],
      [4.589,-3.603,-0.55],
      [-5.813,-0.668,-0.55],
      [-2.51,3.04,-0.55],
      [-3.025,-1.454,-0.55],
      [4.589,-3.603,6.937],
      [5.79,0.742,6.902],
      [-4.604,3.619,3.678],
      [-5.813,-0.668,3.649],
      [-3.025,-1.454,3.581],
      [-2.489,0.533,6.794],
      [-2.489,0.533,3.595],
      [-3.025,-1.454,6.81],
      [-2.51,3.04,3.627],
      [-2.51,3.04,6.764],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [4,3,0],
      [3,4,5],
      [1,7,2],
      [6,2,7],
      [9,0,3],
      [0,9,8],
      [10,3,5],
      [3,10,9],
      [11,12,10],
      [10,13,11],
      [10,5,2],
      [10,6,13],
      [6,10,2],
      [14,15,7],
      [1,4,14],
      [14,7,1],
      [0,8,14],
      [14,4,0],
      [11,14,12],
      [14,11,15],
      [6,7,11],
      [11,13,6],
      [15,11,7],
      [9,10,12],
      [14,8,12],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.589,-3.618],[5.79,0.727]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.87,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-147-amsterdam",
  name: "Scheepsbouwweg 147",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00401/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
