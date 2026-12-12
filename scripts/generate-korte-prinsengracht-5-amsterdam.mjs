// Korte Prinsengracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167580",
  origin: [121154.01,488336.21],
  groundHeight: 44.757,
  groundSamplePoints: [[-4.547,3.709],[-5.263,2.446],[-3.831,4.972],[-5.46,4.227]],
  groundNapM: 1.767,
  parts: [
  {
    vertices: [
      [-4.804,0.511,-0.55],
      [-1.939,5.562,-0.55],
      [5.233,-1.053,-0.55],
      [1.293,-5.234,-0.55],
      [3.321,-3.081,-0.55],
      [-3.353,3.069,-0.55],
      [-3.353,3.069,15.116],
      [-4.804,0.511,11.024],
      [-1.939,5.562,11.26],
      [5.233,-1.053,11.358],
      [1.293,-5.234,10.972],
      [3.321,-3.081,15.202],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,1,5],
      [5,6,8],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [4,11,10],
      [10,3,4],
      [2,9,4],
      [11,4,9],
      [10,11,6],
      [6,7,10],
      [8,6,11],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.94,5.569],[-4.805,0.517]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.32,0.72],[5.4,7.87,0.58],[8.77,11.25,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.89,
    sill: true,
    ledge: 4.84,
    top: {"center":2.9,"width":4.73,"peak":14.98,"eave":11.74,"form":"trap","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-5-amsterdam",
  name: "Korte Prinsengracht 5",
  description: "De gevel aan de waterzijde is circa 5,81 m breed met trapgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00349/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
