// Groenburgwal 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178446",
  origin: [121684.52,486827.79],
  groundHeight: 43.911,
  groundSamplePoints: [[-4.822,2.631],[-5.511,1.398],[-4.133,3.864],[-5.739,3.143]],
  groundNapM: 0.921,
  parts: [
  {
    vertices: [
      [5.048,-0.326,-0.55],
      [2.947,-4.038,-0.55],
      [-5.02,-0.506,-0.55],
      [-2.263,4.426,-0.55],
      [-3.717,1.826,-0.55],
      [3.929,-2.303,-0.55],
      [-2.263,4.426,10.954],
      [-3.717,1.826,16.987],
      [-5.02,-0.506,11.991],
      [5.048,-0.326,11.887],
      [2.947,-4.038,12.929],
      [3.929,-2.303,16.486],
      [3.929,-2.303,16.657],
      [2.295,-1.46,16.663],
    ],
    faces: [
      [4,3,0],
      [4,1,2],
      [5,4,0],
      [1,4,5],
      [6,3,4],
      [4,7,6],
      [8,4,2],
      [4,8,7],
      [3,6,0],
      [9,0,6],
      [8,2,1],
      [1,10,8],
      [11,12,10],
      [1,5,10],
      [11,10,5],
      [11,13,12],
      [0,9,5],
      [11,5,9],
      [10,7,8],
      [13,10,12],
      [7,10,13],
      [7,13,6],
      [9,6,13],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.265,4.439],[-5.022,-0.494]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.5,0.72],[4.58,6.55,0.58],[7.45,9.41,0.58],[10.31,12.28,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.92,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenburgwal-57-amsterdam",
  name: "Groenburgwal 57",
  description: "De gevel aan de waterzijde is circa 5,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03765/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
