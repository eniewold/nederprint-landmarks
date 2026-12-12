// Marnixstraat 241 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173521",
  origin: [120307.33,487685.08],
  groundHeight: 43.788,
  groundSamplePoints: [[6.859,-2.722],[7.335,-1.505],[6.382,-3.94],[7.837,-3.105]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [4.83,-4.226,-0.55],
      [4.653,-4.676,-0.55],
      [-6.552,-0.223,-0.55],
      [-4.649,4.65,-0.55],
      [6.336,0.283,-0.55],
      [4.615,-4.146,-0.55],
      [-6.552,-0.223,15.27],
      [4.653,-4.676,15.228],
      [6.336,0.283,15.255],
      [-4.649,4.65,15.297],
      [4.615,-4.146,15.231],
      [4.83,-4.226,15.23],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,2,1],
      [2,7,6],
      [3,9,8],
      [8,4,3],
      [6,3,2],
      [3,6,9],
      [4,8,10],
      [10,5,4],
      [5,10,11],
      [11,0,5],
      [0,11,7],
      [7,1,0],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.649,-4.666],[6.554,0.205]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.57,0.72],[4.09,5.96,0.58],[6.86,8.73,0.58],[10.17,12.05,0.58],[12.73,14.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.19,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-241-amsterdam",
  name: "Marnixstraat 241",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00029/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
