// Da Costakade 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159114",
  origin: [120012.96,487313.16],
  groundHeight: 43.809,
  groundSamplePoints: [[-7.068,2.872],[-6.499,4.27],[-7.637,1.474],[-8.041,3.268]],
  groundNapM: 0.819,
  parts: [
  {
    vertices: [
      [4.698,-5.174,-0.55],
      [-6.954,-0.435,-0.55],
      [-4.68,5.158,-0.55],
      [6.956,0.425,-0.55],
      [5.489,1.022,-0.55],
      [3.588,-4.723,-0.55],
      [5.489,1.022,16.984],
      [-4.68,5.158,16.423],
      [6.956,0.425,16.241],
      [-6.954,-0.435,16.223],
      [3.588,-4.723,16.806],
      [4.698,-5.174,16.243],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.68,5.16],[-6.955,-0.433]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.35,0.65],[7.36,9.44,0.65],[10.45,12.52,0.65],[13.53,15.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.25,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-19-amsterdam",
  name: "Da Costakade 19",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00021/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
