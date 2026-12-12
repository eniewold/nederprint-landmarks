// Oostenburgergracht 55–57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170532",
  origin: [123369.84,486854.17],
  groundHeight: 44.909,
  groundSamplePoints: [[-3.605,-6.423],[-6.152,-4.967],[-1.058,-7.878],[-4.126,-7.334]],
  groundNapM: 1.919,
  parts: [
  {
    vertices: [
      [2.155,-8.162,-0.55],
      [-8.033,-2.342,-0.55],
      [-2.046,8.093,-0.55],
      [8.019,2.346,-0.55],
      [2.181,-7.877,-0.55],
      [2.282,-7.932,-0.55],
      [2.181,-7.877,13.062],
      [8.019,2.346,13.054],
      [2.282,-7.932,13.062],
      [2.155,-8.162,13.062],
      [-2.046,8.093,13.076],
      [-8.033,-2.342,13.085],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [3,7,4],
      [6,4,7],
      [4,6,8],
      [8,5,4],
      [8,9,5],
      [0,5,9],
      [10,2,1],
      [1,11,10],
      [2,10,7],
      [7,3,2],
      [9,1,0],
      [1,9,11],
      [7,10,6],
      [9,8,6],
      [11,6,10],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.03,-2.34],[2.159,-8.161]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.35,0.72],[4.54,6.58,0.65],[7.59,9.62,0.65],[10.63,12.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.03,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgergracht-5557-amsterdam",
  name: "Oostenburgergracht 55–57",
  description: "De gevel aan de waterzijde is circa 11,73 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01514/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
