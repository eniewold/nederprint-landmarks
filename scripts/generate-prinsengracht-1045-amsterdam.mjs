// Prinsengracht 1045 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180116",
  origin: [121517.2,486112.07],
  groundHeight: 43.982,
  groundSamplePoints: [[-1.07,-4.734],[0.064,-4.981],[-2.204,-4.486],[-1.294,-5.76]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [-1.481,3.945,-0.55],
      [3.045,2.909,-0.55],
      [1.485,-3.896,-0.55],
      [-3.05,-2.907,-0.55],
      [0.861,3.409,-0.55],
      [-0.498,-3.464,-0.55],
      [0.861,3.409,15.34],
      [-1.481,3.945,11.744],
      [3.045,2.909,11.83],
      [-3.05,-2.907,11.525],
      [-0.498,-3.464,15.435],
      [1.485,-3.896,12.254],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.05,-2.92],[1.486,-3.91]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.51,0.72],[4.59,6.56,0.58],[7.46,9.43,0.58],[10.33,12.3,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.94,
    sill: true,
    ledge: 4.03,
    top: {"center":2.32,"width":3.56,"peak":15.33,"eave":12.79,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1045-amsterdam",
  name: "Prinsengracht 1045",
  description: "De gevel aan de waterzijde is circa 4,64 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01522/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
