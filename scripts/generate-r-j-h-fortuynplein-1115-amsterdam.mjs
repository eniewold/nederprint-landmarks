// R.J.H. Fortuynplein 11–15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075731",
  origin: [125027.96,487154.35],
  groundHeight: 44.612,
  groundSamplePoints: [[-1.844,10.434],[-0.356,10.693],[-3.332,10.175],[-2.024,11.468]],
  groundNapM: 1.622,
  parts: [
  {
    vertices: [
      [4.614,-8.544,-0.55],
      [-1.422,-9.58,-0.55],
      [-4.588,8.578,-0.55],
      [1.364,9.614,-0.55],
      [2.057,5.743,-0.55],
      [1.25,-9.122,-0.55],
      [-3.922,4.759,-0.55],
      [-4.588,8.578,7.318],
      [-3.922,4.759,8.633],
      [-1.276,5.194,11.23],
      [-1.276,5.194,8.644],
      [-3.922,4.759,10.274],
      [4.614,-8.544,10.229],
      [2.057,5.743,8.657],
      [2.057,5.743,10.241],
      [1.25,-9.122,11.23],
      [-1.422,-9.58,10.263],
      [1.364,9.614,7.323],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [7,2,6],
      [6,8,7],
      [8,11,10],
      [9,10,11],
      [13,14,12],
      [0,4,13],
      [13,12,0],
      [12,5,0],
      [5,12,15],
      [8,6,1],
      [8,16,11],
      [16,8,1],
      [2,7,3],
      [17,3,7],
      [3,17,4],
      [13,4,17],
      [16,1,5],
      [5,15,16],
      [10,9,14],
      [14,13,10],
      [11,16,9],
      [15,9,16],
      [7,8,10],
      [13,17,10],
      [7,10,17],
      [15,12,14],
      [14,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.613,-8.537],[1.363,9.622]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.57,0.72],[3.76,5.24,0.65],[6.25,7.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.36,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "r-j-h-fortuynplein-1115-amsterdam",
  name: "R.J.H. Fortuynplein 11–15",
  description: "De gevel aan de waterzijde is circa 18,45 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_11-43-26_00068/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
