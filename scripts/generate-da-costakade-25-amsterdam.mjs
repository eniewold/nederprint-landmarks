// Da Costakade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157075",
  origin: [120007.51,487295.92],
  groundHeight: 43.761,
  groundSamplePoints: [[-8.307,3.367],[-8.863,1.971],[-7.752,4.763],[-9.283,3.755]],
  groundNapM: 0.771,
  parts: [
  {
    vertices: [
      [8.179,-0.035,-0.55],
      [5.92,-5.639,-0.55],
      [3.877,-4.823,-0.55],
      [-8.163,0.073,-0.55],
      [-5.942,5.657,-0.55],
      [5.691,0.927,-0.55],
      [3.554,-4.692,-0.55],
      [3.554,-4.692,16.481],
      [3.554,-4.692,13.351],
      [5.691,0.927,13.36],
      [5.691,0.927,16.493],
      [3.877,-4.823,13.214],
      [-5.942,5.657,16.214],
      [-8.163,0.073,16.199],
      [5.92,-5.639,12.349],
      [8.179,-0.035,12.31],
    ],
    faces: [
      [2,0,1],
      [3,5,6],
      [5,3,4],
      [0,2,5],
      [6,5,2],
      [9,10,7],
      [7,8,9],
      [11,6,2],
      [6,11,8],
      [13,4,3],
      [4,13,12],
      [8,3,6],
      [8,7,13],
      [3,8,13],
      [14,2,1],
      [2,14,11],
      [5,9,15],
      [15,0,5],
      [0,15,1],
      [14,1,15],
      [4,12,9],
      [9,5,4],
      [10,9,12],
      [8,11,9],
      [15,9,11],
      [14,15,11],
      [13,7,10],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.942,5.659],[-8.164,0.076]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.32,0.65],[7.33,9.39,0.65],[10.4,12.46,0.65],[13.47,15.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.17,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-25-amsterdam",
  name: "Da Costakade 25",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00025/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
