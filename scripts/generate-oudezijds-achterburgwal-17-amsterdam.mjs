// Oudezijds Achterburgwal 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177987",
  origin: [121827.4,487481.38],
  groundHeight: 43.584,
  groundSamplePoints: [[-4.227,2.528],[-3.784,3.21],[-4.67,1.846],[-5.107,3.1]],
  groundNapM: 0.594,
  parts: [
  {
    vertices: [
      [2.584,-3.028,-0.55],
      [2.301,-2.855,-0.55],
      [2.173,-3.033,-0.55],
      [-3.979,0.433,-0.55],
      [-2.209,3.161,-0.55],
      [3.788,-0.337,-0.55],
      [3.788,-0.337,9.754],
      [-2.209,3.161,9.684],
      [-3.979,0.433,9.602],
      [2.173,-3.033,9.675],
      [2.301,-2.855,9.681],
      [2.584,-3.028,9.684],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [1,10,9],
      [9,2,1],
      [5,6,11],
      [11,0,5],
      [8,4,3],
      [4,8,7],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.209,3.157],[-3.98,0.429]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.27,0.58],[7.17,8.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.59,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-17-amsterdam",
  name: "Oudezijds Achterburgwal 17",
  description: "De gevel aan de waterzijde is circa 3,25 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
