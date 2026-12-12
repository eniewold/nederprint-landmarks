// Oudezijds Achterburgwal 5–7 · pand 177983 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177983",
  origin: [121839.18,487493.94],
  groundHeight: 44.184,
  groundSamplePoints: [[-6.958,4.8],[-7.968,3.11],[-5.948,6.49],[-7.859,5.338]],
  groundNapM: 1.194,
  parts: [
  {
    vertices: [
      [-3.779,7.49,-0.55],
      [3.134,3.509,-0.55],
      [1.56,-0.011,-0.55],
      [8.619,-4.078,-0.55],
      [7.38,-7.867,-0.55],
      [-7.818,0.731,-0.55],
      [2.677,-0.655,-0.55],
      [8.047,-5.828,-0.55],
      [0.624,-4.046,-0.55],
      [3.134,3.509,14.119],
      [-3.779,7.49,14.035],
      [1.56,-0.011,14.113],
      [-7.818,0.731,14.011],
      [2.677,-0.655,14.126],
      [2.677,-0.655,10.95],
      [0.624,-4.046,10.594],
      [0.624,-4.046,14.114],
      [8.619,-4.078,11.145],
      [8.047,-5.828,13.742],
      [7.38,-7.867,10.569],
      [1.688,-2.289,13.689],
      [1.688,-2.289,14.12],
    ],
    faces: [
      [0,1,2],
      [6,3,7],
      [7,4,8],
      [2,5,0],
      [8,6,7],
      [5,2,8],
      [6,8,2],
      [0,10,1],
      [9,1,10],
      [1,9,11],
      [11,2,1],
      [12,0,5],
      [0,12,10],
      [2,11,14],
      [14,6,2],
      [13,14,11],
      [15,5,8],
      [15,16,12],
      [5,15,12],
      [6,14,3],
      [17,3,14],
      [3,17,7],
      [18,7,17],
      [7,18,19],
      [19,4,7],
      [19,8,4],
      [8,19,15],
      [20,21,16],
      [16,15,20],
      [14,13,20],
      [21,20,13],
      [12,16,11],
      [9,10,11],
      [21,13,11],
      [12,11,10],
      [21,11,16],
      [20,15,19],
      [19,18,20],
      [18,17,14],
      [14,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.779,7.487],[-7.819,0.727]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.12,0.72],[5.2,7.41,0.58],[8.31,10.51,0.58],[11.41,13.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.98,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-57-12177983-amsterdam",
  name: "Oudezijds Achterburgwal 5–7 · pand 177983",
  description: "De gevel aan de waterzijde is circa 7,88 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
