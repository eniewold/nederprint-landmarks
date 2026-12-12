// Oudezijds Achterburgwal 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171859",
  origin: [121759.83,487372.05],
  groundHeight: 43.459,
  groundSamplePoints: [[-10.147,4.831],[-9.354,6.048],[-10.94,3.613],[-11.027,5.404]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [9.899,-1.051,-0.55],
      [7.8,-6.848,-0.55],
      [-10.601,1.659,-0.55],
      [-7.429,6.528,-0.55],
      [-0.656,-2.939,-0.55],
      [-10.187,2.294,-0.55],
      [9.899,-1.051,13.189],
      [-7.429,6.528,13.008],
      [-0.656,-2.939,13.421],
      [7.8,-6.848,13.521],
      [-10.187,2.294,13.266],
      [-10.601,1.659,14.39],
      [-0.656,-2.939,14.523],
      [0.545,-2.654,13.391],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [3,7,0],
      [6,0,7],
      [8,4,1],
      [1,9,8],
      [7,3,5],
      [5,10,7],
      [0,6,1],
      [9,1,6],
      [10,5,2],
      [2,11,10],
      [8,2,4],
      [8,12,11],
      [2,8,11],
      [12,8,13],
      [11,12,10],
      [13,10,12],
      [6,7,13],
      [8,9,13],
      [10,13,7],
      [6,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.43,6.529],[-10.601,1.659]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.54,0.72],[4.62,6.61,0.58],[7.51,9.5,0.58],[10.4,12.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.03,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-59-amsterdam",
  name: "Oudezijds Achterburgwal 59",
  description: "De gevel aan de waterzijde is circa 5,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01515/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
