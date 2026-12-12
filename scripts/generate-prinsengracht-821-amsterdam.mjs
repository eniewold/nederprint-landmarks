// Prinsengracht 821 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171286",
  origin: [121047.25,486222.58],
  groundHeight: 43.912,
  groundSamplePoints: [[-1.635,-7.23],[-3.064,-6.926],[-0.206,-7.535],[-1.854,-8.257]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [-3.939,-5.365,-0.55],
      [-3.531,-3.648,-0.55],
      [-3.812,-3.612,-0.55],
      [-1.412,6.58,-0.55],
      [4.143,5.347,-0.55],
      [1.504,-6.524,-0.55],
      [-1.662,5.517,-0.55],
      [2.574,5.695,-0.55],
      [1.89,-4.785,-0.55],
      [-1.662,5.517,15.747],
      [-1.662,5.517,12.876],
      [-3.812,-3.612,16.027],
      [-1.412,6.58,12.931],
      [-3.939,-5.365,11.7],
      [1.504,-6.524,12.295],
      [-3.531,-3.648,15.408],
      [-3.531,-3.648,16.027],
      [-1.435,-3.903,16.025],
      [1.89,-4.785,16.036],
      [2.574,5.695,15.722],
      [2.574,5.695,12.846],
      [4.143,5.347,15.726],
    ],
    faces: [
      [1,2,6],
      [6,3,7],
      [7,4,8],
      [1,5,0],
      [8,6,7],
      [5,1,8],
      [6,8,1],
      [10,6,2],
      [10,11,9],
      [11,10,2],
      [10,3,6],
      [3,10,12],
      [13,0,5],
      [5,14,13],
      [13,1,0],
      [1,13,15],
      [16,15,17],
      [8,18,14],
      [14,5,8],
      [10,9,19],
      [19,20,10],
      [3,12,20],
      [20,7,3],
      [4,21,8],
      [18,8,21],
      [20,19,21],
      [4,7,20],
      [20,21,4],
      [15,2,1],
      [15,16,11],
      [2,15,11],
      [13,17,15],
      [17,13,14],
      [17,14,18],
      [12,10,20],
      [19,9,17],
      [18,21,19],
      [11,16,9],
      [17,18,19],
      [17,9,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.211,-5.301],[1.504,-6.519]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,6.22,0.65],[7.23,9.23,0.65],[10.24,12.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.87,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-821-amsterdam",
  name: "Prinsengracht 821",
  description: "De gevel aan de waterzijde is circa 5,84 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02612/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
