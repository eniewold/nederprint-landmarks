// Olifantswerf 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170391",
  origin: [123252.74,487310.17],
  groundHeight: 44.085,
  groundSamplePoints: [[4.823,-4.837],[7.733,-1.931],[5.565,-5.58],[8.475,-2.674]],
  groundNapM: 1.095,
  parts: [
  {
    vertices: [
      [9.69,1.941,-0.55],
      [3.755,-4.074,-0.55],
      [3.67,-3.989,-0.55],
      [-1.95,-9.683,-0.55],
      [-9.674,-2.077,-0.55],
      [-4.057,3.618,-0.55],
      [-4.143,3.703,-0.55],
      [1.8,9.73,-0.55],
      [-1.95,-9.683,14.274],
      [3.67,-3.989,14.276],
      [-4.143,3.703,14.292],
      [-4.057,3.618,14.292],
      [1.8,9.73,14.294],
      [3.755,-4.074,14.276],
      [9.69,1.941,14.278],
      [-9.674,-2.077,14.29],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [2,9,8],
      [8,3,2],
      [5,10,6],
      [10,5,11],
      [10,7,6],
      [7,10,12],
      [0,14,13],
      [13,1,0],
      [1,9,2],
      [9,1,13],
      [15,5,4],
      [5,15,11],
      [8,4,3],
      [4,8,15],
      [7,12,14],
      [14,0,7],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,12],
      [9,11,8],
      [9,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.95,-9.694],[9.689,1.93]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.68,0.72],[3.87,5.55,0.65],[6.56,8.23,0.65],[9.24,10.91,0.65],[11.92,13.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.24,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-81-amsterdam",
  name: "Olifantswerf 81",
  description: "De gevel aan de waterzijde is circa 16,45 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01820/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
