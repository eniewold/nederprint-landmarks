// Amstel 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180337",
  origin: [121536.45,486668.94],
  groundHeight: 43.734,
  groundSamplePoints: [[-0.675,6.543],[-2.258,6.393],[0.909,6.693],[-0.774,7.588]],
  groundNapM: 0.744,
  parts: [
  {
    vertices: [
      [3.676,-4.867,-0.55],
      [-2.562,-5.557,-0.55],
      [-3.715,4.905,-0.55],
      [2.62,5.503,-0.55],
      [1.315,-5.13,-0.55],
      [0.076,-5.267,-0.55],
      [-2.711,4.999,-0.55],
      [2.252,5.47,-0.55],
      [-2.711,4.999,13.968],
      [-2.711,4.999,12.963],
      [-3.715,4.905,12.561],
      [2.252,5.47,13.033],
      [3.676,-4.867,12.809],
      [2.62,5.503,12.525],
      [-2.562,-5.557,12.506],
      [1.315,-5.13,16.066],
      [-0.25,2.332,16.958],
      [-0.25,2.332,16.093],
      [0.516,1.707,16.019],
      [-2.714,4.342,13.859],
      [-0.752,1.704,16.163],
      [0.076,-5.267,16.209],
    ],
    faces: [
      [6,5,1],
      [1,2,6],
      [0,7,3],
      [7,0,4],
      [5,6,4],
      [7,4,6],
      [2,10,6],
      [9,6,10],
      [8,9,10],
      [6,9,7],
      [11,7,9],
      [3,13,0],
      [12,0,13],
      [14,2,1],
      [2,14,10],
      [12,4,0],
      [4,12,15],
      [16,17,18],
      [8,19,9],
      [7,11,13],
      [13,3,7],
      [16,20,17],
      [15,5,4],
      [5,15,21],
      [14,1,5],
      [5,21,14],
      [11,9,19],
      [19,16,11],
      [11,16,18],
      [12,13,18],
      [18,15,12],
      [11,18,13],
      [17,20,18],
      [15,18,21],
      [20,21,18],
      [14,21,20],
      [20,16,19],
      [19,8,10],
      [19,14,20],
      [14,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.62,5.499],[-3.715,4.899]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.6,0.72],[4.68,6.72,0.58],[7.62,9.66,0.58],[10.56,12.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.24,
    sill: true,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-56-amsterdam",
  name: "Amstel 56",
  description: "De gevel aan de waterzijde is circa 6,36 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01183/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
