// Amstel 310 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183019",
  origin: [121970.76,486100.36],
  groundHeight: 43.849,
  groundSamplePoints: [[6.644,2.058],[6.316,3.0],[7.635,2.404],[7.963,1.462]],
  groundNapM: 0.859,
  parts: [
  {
    vertices: [
      [6.024,-0.267,-0.55],
      [-4.78,-3.514,-0.55],
      [-5.933,0.325,-0.55],
      [4.712,3.499,-0.55],
      [5.439,1.414,-0.55],
      [-5.255,-1.934,-0.55],
      [5.439,1.414,13.017],
      [4.712,3.499,9.792],
      [-5.255,-1.934,12.937],
      [-4.78,-3.514,10.51],
      [-5.933,0.325,9.489],
      [6.024,-0.267,10.4],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [11,1,0],
      [1,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [9,6,8],
      [6,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.025,-0.269],[4.713,3.497]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.04,0.72],[5.12,7.33,0.58],[8.23,10.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.07,
    sill: true,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-310-amsterdam",
  name: "Amstel 310",
  description: "De gevel aan de waterzijde is circa 3,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
