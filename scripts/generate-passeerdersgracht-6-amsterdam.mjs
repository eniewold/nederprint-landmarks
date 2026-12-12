// Passeerdersgracht 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173805",
  origin: [120587.76,486740.39],
  groundHeight: 43.85,
  groundSamplePoints: [[2.985,-3.08],[0.994,-4.193],[2.502,-4.553],[1.507,-5.109]],
  groundNapM: 0.86,
  parts: [
  {
    vertices: [
      [-3.266,1.421,-0.55],
      [0.574,3.567,-0.55],
      [3.321,-1.349,-0.55],
      [-0.659,-3.575,-0.55],
      [-2.127,2.057,-0.55],
      [-1.191,2.579,-0.55],
      [0.8,3.161,-0.55],
      [2.388,-1.871,-0.55],
      [1.561,-2.334,-0.55],
      [0.531,-2.91,-0.55],
      [-1.191,2.579,10.298],
      [-2.127,2.057,8.81],
      [3.321,-1.349,8.878],
      [0.8,3.161,6.955],
      [0.8,3.161,8.727],
      [0.574,3.567,6.942],
      [2.388,-1.871,8.875],
      [1.254,0.161,8.807],
      [0.531,-2.91,8.812],
      [1.561,-2.334,10.448],
      [-0.659,-3.575,8.955],
      [-3.266,1.421,8.947],
    ],
    faces: [
      [5,1,6],
      [6,2,7],
      [4,8,9],
      [9,3,0],
      [8,5,6],
      [8,6,7],
      [9,0,4],
      [8,4,5],
      [4,11,5],
      [10,5,11],
      [13,14,12],
      [2,6,13],
      [13,12,2],
      [1,15,6],
      [13,6,15],
      [5,10,15],
      [15,1,5],
      [16,7,2],
      [2,12,16],
      [14,13,17],
      [18,9,8],
      [8,19,18],
      [18,3,9],
      [3,18,20],
      [16,8,7],
      [8,16,19],
      [21,0,3],
      [3,20,21],
      [0,21,11],
      [11,4,0],
      [16,12,17],
      [14,17,12],
      [15,10,13],
      [17,13,10],
      [19,16,17],
      [19,17,10],
      [21,20,18],
      [18,11,21],
      [11,18,19],
      [19,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.66,-3.571],[3.321,-1.345]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.71,0.72],[5.79,8.19,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.83,
    sill: true,
    ledge: 5.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-6-amsterdam",
  name: "Passeerdersgracht 6",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
