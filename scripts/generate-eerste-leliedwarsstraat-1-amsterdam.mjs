// Eerste Leliedwarsstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172892",
  origin: [120641.75,487699.45],
  groundHeight: 43.607,
  groundSamplePoints: [[-1.225,3.335],[1.529,4.253],[-3.978,2.417],[-1.557,4.331]],
  groundNapM: 0.617,
  parts: [
  {
    vertices: [
      [-6.079,-0.735,-0.55],
      [-6.303,0.224,-0.55],
      [-5.368,0.555,-0.55],
      [4.71,3.896,-0.55],
      [6.342,-0.399,-0.55],
      [4.301,-1.052,-0.55],
      [4.258,-0.931,-0.55],
      [-4.803,-3.837,-0.55],
      [-5.682,-1.606,-0.55],
      [-5.76,-1.508,-0.55],
      [5.372,2.155,-0.55],
      [-6.303,0.224,7.262],
      [-6.079,-0.735,8.764],
      [-5.368,0.555,7.249],
      [-5.682,-1.606,10.227],
      [-4.803,-3.837,6.711],
      [4.258,-0.931,6.518],
      [4.301,-1.052,6.328],
      [6.342,-0.399,6.284],
      [5.372,2.155,10.292],
      [4.71,3.896,7.436],
      [-5.76,-1.508,10.045],
    ],
    faces: [
      [2,9,0],
      [0,1,2],
      [6,3,10],
      [6,4,5],
      [2,7,8],
      [9,2,8],
      [4,6,10],
      [7,2,6],
      [3,6,2],
      [11,1,0],
      [0,12,11],
      [1,11,13],
      [13,2,1],
      [15,8,7],
      [8,15,14],
      [16,7,6],
      [7,16,15],
      [17,6,5],
      [6,17,16],
      [18,5,4],
      [5,18,17],
      [10,19,18],
      [18,4,10],
      [3,20,10],
      [19,10,20],
      [12,0,9],
      [9,21,12],
      [21,9,8],
      [8,14,21],
      [2,13,3],
      [20,3,13],
      [16,19,14],
      [14,15,16],
      [16,17,18],
      [19,16,18],
      [14,19,20],
      [12,21,13],
      [13,11,12],
      [14,20,13],
      [14,13,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.709,3.89],[-6.305,0.218]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.48,0.72],[3.67,5.04,0.65],[6.05,7.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.07,
    sill: false,
    ledge: 3.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leliedwarsstraat-1-amsterdam",
  name: "Eerste Leliedwarsstraat 1",
  description: "De gevel aan de waterzijde is circa 11,61 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01193/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
