// Achtergracht 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183018",
  origin: [121967.11,486085.52],
  groundHeight: 43.881,
  groundSamplePoints: [[1.344,-4.2],[2.988,-3.675],[-0.3,-4.724],[1.663,-5.2]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [4.221,-1.863,-0.55],
      [-2.354,-3.96,-0.55],
      [-4.223,1.896,-0.55],
      [2.376,3.945,-0.55],
      [4.043,-1.301,-0.55],
      [3.602,-2.061,-0.55],
      [4.043,-1.301,16.005],
      [4.043,-1.301,13.868],
      [2.376,3.945,16.148],
      [3.468,-1.561,15.994],
      [3.468,-1.561,13.905],
      [-4.223,1.896,16.05],
      [-2.354,-3.96,15.89],
      [4.221,-1.863,13.821],
      [3.602,-2.061,13.865],
      [3.602,-2.061,15.98],
    ],
    faces: [
      [5,3,4],
      [5,4,0],
      [2,5,1],
      [3,5,2],
      [3,8,7],
      [7,4,3],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [12,2,1],
      [2,12,11],
      [2,11,3],
      [8,3,11],
      [4,7,13],
      [13,0,4],
      [14,1,5],
      [14,15,12],
      [1,14,12],
      [10,9,15],
      [15,14,10],
      [13,5,0],
      [5,13,14],
      [11,12,9],
      [6,8,9],
      [15,9,12],
      [11,9,8],
      [7,10,13],
      [14,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.354,-3.962],[4.222,-1.865]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.45,0.72],[4.53,6.53,0.58],[7.43,9.42,0.58],[10.32,12.32,0.58],[13.22,15.21,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.85,
    sill: true,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "achtergracht-45-amsterdam",
  name: "Achtergracht 45",
  description: "De gevel aan de waterzijde is circa 6,9 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01547/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
