// Marnixstraat 219 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174803",
  origin: [120357.5,487820.8],
  groundHeight: 44.38,
  groundSamplePoints: [[-4.022,1.639],[-5.272,-1.524],[-2.771,4.803],[-4.998,2.025]],
  groundNapM: 1.39,
  parts: [
  {
    vertices: [
      [0.279,-7.48,-0.55],
      [-5.264,-5.195,-0.55],
      [-0.262,7.459,-0.55],
      [5.264,5.158,-0.55],
      [-3.444,-0.592,-0.55],
      [-2.762,1.135,-0.55],
      [-2.02,3.01,-0.55],
      [5.264,5.158,16.925],
      [-0.262,7.459,12.501],
      [-2.02,3.01,12.51],
      [0.279,-7.48,16.957],
      [-5.264,-5.195,12.527],
      [-3.444,-0.592,12.517],
      [-2.762,1.135,15.235],
      [-0.614,0.209,14.241],
      [-0.614,0.209,14.834],
      [-0.534,-0.13,14.389],
      [-0.854,1.23,13.797],
    ],
    faces: [
      [5,3,0],
      [0,1,4],
      [3,5,6],
      [3,6,2],
      [5,0,4],
      [2,8,3],
      [7,3,8],
      [8,2,6],
      [6,9,8],
      [3,7,0],
      [10,0,7],
      [11,1,0],
      [0,10,11],
      [12,4,1],
      [1,11,12],
      [12,5,4],
      [5,12,13],
      [15,16,14],
      [14,17,15],
      [9,6,5],
      [5,13,9],
      [16,13,12],
      [13,16,15],
      [7,8,9],
      [11,10,12],
      [16,12,10],
      [17,14,7],
      [7,9,17],
      [7,16,10],
      [16,7,14],
      [15,17,13],
      [9,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.265,7.47],[-5.267,-5.184]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.74,3.7,0.705],[4.28,6.23,0.58],[7.13,9.08,0.58],[9.98,11.93,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.85,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-219-amsterdam",
  name: "Marnixstraat 219 (Amsterdam)",
  description: "Marnixstraat 219 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02188/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
