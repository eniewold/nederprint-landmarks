// Wethouder De Roosplein 192–199 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066187",
  origin: [128011.69,478621.03],
  groundHeight: 42.082,
  groundSamplePoints: [[-0.078,-10.08],[2.995,-10.082],[-3.15,-10.079],[-0.078,-11.13]],
  groundNapM: -0.908,
  parts: [
  {
    vertices: [
      [6.069,-8.745,-0.55],
      [-6.222,-8.739,-0.55],
      [-6.218,3.76,-0.55],
      [-5.437,3.761,-0.55],
      [-5.442,9.058,-0.55],
      [5.468,9.06,-0.55],
      [5.468,6.73,-0.55],
      [6.067,6.729,-0.55],
      [-5.442,9.058,10.949],
      [5.468,6.73,10.947],
      [5.468,9.06,10.948],
      [6.067,6.729,10.947],
      [-5.437,3.761,10.946],
      [-6.222,-8.739,10.939],
      [6.069,-8.745,10.938],
      [-6.218,3.76,10.946],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [5,10,9],
      [9,6,5],
      [6,9,11],
      [11,7,6],
      [12,4,3],
      [4,12,8],
      [4,8,10],
      [10,5,4],
      [14,1,0],
      [1,14,13],
      [2,15,12],
      [12,3,2],
      [13,2,1],
      [2,13,15],
      [7,11,14],
      [14,0,7],
      [15,13,12],
      [10,8,9],
      [14,11,9],
      [14,12,13],
      [12,9,8],
      [12,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.222,-8.727],[6.068,-8.733]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.42,0.72],[4.61,6.93,0.65],[7.94,10.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.9,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-roosplein-192199-amsterdam",
  name: "Wethouder De Roosplein 192–199",
  description: "De gevel aan de waterzijde is circa 12,29 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_10-13-12_00521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
