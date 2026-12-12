// Rapenburgerplein 2–3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170739",
  origin: [122567.95,487052.34],
  groundHeight: 45.203,
  groundSamplePoints: [[2.689,-2.95],[4.404,-1.851],[0.973,-4.049],[3.255,-3.834]],
  groundNapM: 2.213,
  parts: [
  {
    vertices: [
      [1.13,4.096,-0.55],
      [5.393,0.372,-0.55],
      [-1.47,-4.025,-0.55],
      [-5.293,-0.68,-0.55],
      [4.531,-0.18,-0.55],
      [2.936,2.517,-0.55],
      [2.936,2.517,9.486],
      [1.13,4.096,9.469],
      [5.393,0.372,14.326],
      [2.936,2.517,13.662],
      [-5.293,-0.68,9.546],
      [-1.47,-4.025,9.583],
      [4.531,-0.18,9.519],
      [4.531,-0.18,12.696],
    ],
    faces: [
      [0,2,3],
      [2,0,5],
      [5,1,4],
      [2,5,4],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [3,10,7],
      [7,0,3],
      [10,3,2],
      [2,11,10],
      [13,6,12],
      [6,13,9],
      [12,4,1],
      [12,8,13],
      [8,12,1],
      [12,2,4],
      [2,12,11],
      [13,8,9],
      [7,10,11],
      [12,6,11],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.471,-4.011],[5.392,0.385]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.22,0.58],[7.12,8.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.51,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburgerplein-23-amsterdam",
  name: "Rapenburgerplein 2–3",
  description: "De gevel aan de waterzijde is circa 8,15 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01577/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
