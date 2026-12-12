// Amstel 274 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182465",
  origin: [121922.95,486241.69],
  groundHeight: 44.052,
  groundSamplePoints: [[10.88,3.37],[10.502,4.626],[11.257,2.115],[11.885,3.673]],
  groundNapM: 1.062,
  parts: [
  {
    vertices: [
      [-10.093,-0.252,-0.55],
      [8.832,5.492,-0.55],
      [10.341,0.472,-0.55],
      [-2.422,-3.424,-0.55],
      [-2.306,-3.812,-0.55],
      [-8.426,-5.631,-0.55],
      [-2.335,-3.398,-0.55],
      [-3.959,1.61,-0.55],
      [-2.306,-3.812,2.779],
      [-2.422,-3.424,2.785],
      [-8.426,-5.631,2.707],
      [-3.959,1.61,14.85],
      [-3.959,1.61,2.867],
      [-2.335,-3.398,2.786],
      [-2.335,-3.398,14.878],
      [8.832,5.492,14.923],
      [-10.093,-0.252,2.794],
      [10.341,0.472,14.95],
    ],
    faces: [
      [7,6,3],
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [3,9,8],
      [8,4,3],
      [10,5,4],
      [4,8,10],
      [14,12,13],
      [12,14,11],
      [9,3,6],
      [6,13,9],
      [12,11,15],
      [1,7,12],
      [12,15,1],
      [0,16,7],
      [12,7,16],
      [1,15,2],
      [17,2,15],
      [10,0,5],
      [0,10,16],
      [13,6,2],
      [13,17,14],
      [17,13,2],
      [13,12,9],
      [10,8,9],
      [16,9,12],
      [16,10,9],
      [15,11,14],
      [14,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.342,0.471],[8.832,5.492]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.81,0.65],[6.82,8.62,0.65],[9.63,11.43,0.65],[12.44,14.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.89,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-274-amsterdam",
  name: "Amstel 274",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01267/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
