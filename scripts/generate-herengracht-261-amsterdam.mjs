// Herengracht 261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177169",
  origin: [120961.86,487202.07],
  groundHeight: 43.572,
  groundSamplePoints: [[-7.106,0.781],[-7.208,-0.526],[-7.005,2.088],[-8.153,0.862]],
  groundNapM: 0.582,
  parts: [
  {
    vertices: [
      [-5.962,-1.922,-0.55],
      [-5.596,3.194,-0.55],
      [-5.558,3.306,-0.55],
      [6.078,1.927,-0.55],
      [5.462,-3.275,-0.55],
      [5.754,-0.807,-0.55],
      [-5.784,0.571,-0.55],
      [6.078,1.927,11.472],
      [-5.558,3.306,11.396],
      [-5.784,0.571,16.444],
      [-5.962,-1.922,11.816],
      [-5.596,3.194,11.609],
      [5.462,-3.275,11.933],
      [5.754,-0.807,16.541],
    ],
    faces: [
      [5,4,0],
      [2,6,1],
      [6,2,3],
      [6,5,0],
      [5,6,3],
      [2,8,3],
      [7,3,8],
      [10,6,0],
      [6,10,9],
      [8,2,1],
      [1,11,8],
      [11,1,6],
      [6,9,11],
      [10,0,4],
      [4,12,10],
      [3,7,5],
      [13,5,7],
      [5,13,12],
      [12,4,5],
      [11,9,13],
      [7,8,11],
      [11,13,7],
      [12,13,9],
      [9,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.558,3.291],[-5.963,-1.937]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.95,0.72],[4.03,5.45,0.58],[6.35,7.76,0.58],[8.66,10.08,0.58],[10.98,12.39,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.75,
    sill: true,
    ledge: 3.19,
    top: {"center":2.62,"width":4.16,"peak":16.2,"eave":12.6,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-261-amsterdam",
  name: "Herengracht 261",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met halsgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
