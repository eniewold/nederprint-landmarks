// Kerkstraat 155 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176076",
  origin: [121057.93,486288.85],
  groundHeight: 44.326,
  groundSamplePoints: [[-1.089,-4.085],[-0.275,-4.262],[-1.904,-3.907],[-1.312,-5.111]],
  groundNapM: 1.336,
  parts: [
  {
    vertices: [
      [-2.431,-2.417,-0.55],
      [-1.167,3.377,-0.55],
      [2.799,1.613,-0.55],
      [0.826,-3.126,-0.55],
      [0.298,2.726,-0.55],
      [1.345,2.26,-0.55],
      [-0.455,-2.847,-0.55],
      [-1.633,-2.59,-0.55],
      [0.298,2.726,13.43],
      [0.298,2.726,10.469],
      [-1.167,3.377,13.281],
      [1.345,2.26,12.021],
      [1.345,2.26,11.06],
      [-0.455,-2.847,11.78],
      [-0.455,-2.847,10.659],
      [0.826,-3.126,10.68],
      [-2.431,-2.417,13.312],
      [-1.633,-2.59,10.145],
      [-1.633,-2.59,13.388],
      [2.799,1.613,11.061],
    ],
    faces: [
      [0,1,4],
      [3,5,2],
      [5,3,6],
      [7,0,4],
      [5,6,4],
      [6,7,4],
      [1,10,9],
      [9,4,1],
      [8,9,10],
      [4,9,5],
      [12,5,9],
      [11,12,9],
      [12,11,13],
      [13,14,12],
      [14,6,3],
      [3,15,14],
      [17,0,7],
      [17,18,16],
      [0,17,16],
      [9,8,18],
      [18,17,9],
      [10,1,0],
      [0,16,10],
      [2,19,15],
      [15,3,2],
      [5,12,2],
      [19,2,12],
      [17,7,6],
      [14,13,17],
      [17,6,14],
      [18,8,16],
      [10,16,8],
      [14,15,12],
      [19,12,15],
      [17,13,11],
      [11,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.431,-2.411],[0.827,-3.12]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.66,4.0,0.72],[4.68,6.76,0.58],[7.66,9.75,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.67,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-155-amsterdam",
  name: "Kerkstraat 155 (Amsterdam)",
  description: "Kerkstraat 155 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00359/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
