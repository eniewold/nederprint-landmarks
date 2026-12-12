// Lijnbaansgracht 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168374",
  origin: [120245.59,487345.82],
  groundHeight: 43.394,
  groundSamplePoints: [[-9.027,2.03],[-8.718,3.423],[-9.337,0.637],[-10.052,2.258]],
  groundNapM: 0.404,
  parts: [
  {
    vertices: [
      [-7.088,4.51,-0.55],
      [7.588,1.383,-0.55],
      [6.864,0.193,-0.55],
      [8.821,-4.704,-0.55],
      [-8.328,-1.062,-0.55],
      [7.588,1.383,8.775],
      [-7.088,4.51,8.588],
      [6.864,0.193,8.695],
      [-8.328,-1.062,8.264],
      [8.821,-4.704,8.483],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [0,6,1],
      [5,1,6],
      [1,5,7],
      [7,2,1],
      [8,0,4],
      [0,8,6],
      [8,4,3],
      [3,9,8],
      [2,7,9],
      [9,3,2],
      [6,8,7],
      [7,5,6],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.09,4.523],[-8.329,-1.049]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.44,0.72],[5.52,7.65,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.29,
    sill: true,
    ledge: 4.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-110-amsterdam",
  name: "Lijnbaansgracht 110",
  description: "De gevel aan de waterzijde is circa 5,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00547/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
