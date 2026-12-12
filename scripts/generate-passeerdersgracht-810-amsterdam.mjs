// Passeerdersgracht 8–10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173804",
  origin: [120578.49,486740.5],
  groundHeight: 43.541,
  groundSamplePoints: [[3.977,-7.621],[1.348,-8.993],[6.606,-6.25],[4.463,-8.552]],
  groundNapM: 0.551,
  parts: [
  {
    vertices: [
      [-8.609,3.686,-0.55],
      [1.903,9.171,-0.55],
      [8.611,-3.685,-0.55],
      [-1.905,-9.172,-0.55],
      [-2.583,-7.872,-0.55],
      [-3.269,6.472,-0.55],
      [2.757,7.534,-0.55],
      [7.722,-1.982,-0.55],
      [-3.269,6.472,13.831],
      [-3.269,6.472,11.297],
      [-8.609,3.686,13.827],
      [1.903,9.171,11.258],
      [2.757,7.534,13.835],
      [7.722,-1.982,13.83],
      [7.722,-1.982,11.129],
      [-1.905,-9.172,11.362],
      [8.611,-3.685,11.285],
      [-2.583,-7.872,13.821],
      [-2.583,-7.872,11.243],
      [-2.116,5.024,13.831],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [7,4,5],
      [5,6,7],
      [2,4,7],
      [0,10,9],
      [9,5,0],
      [8,9,10],
      [5,9,11],
      [11,1,5],
      [1,11,6],
      [12,6,11],
      [6,12,14],
      [14,7,6],
      [13,14,12],
      [16,3,2],
      [3,16,15],
      [13,18,14],
      [18,13,17],
      [18,0,4],
      [18,17,10],
      [0,18,10],
      [8,19,9],
      [18,4,3],
      [3,15,18],
      [7,14,2],
      [16,2,14],
      [12,11,19],
      [9,19,11],
      [13,12,19],
      [10,17,19],
      [19,8,10],
      [13,19,17],
      [18,15,16],
      [16,14,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.905,-9.168],[8.61,-3.681]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.63,0.72],[3.82,5.4,0.65],[6.41,8.0,0.65],[9.01,10.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.24,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-810-amsterdam",
  name: "Passeerdersgracht 8–10",
  description: "De gevel aan de waterzijde is circa 11,86 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
