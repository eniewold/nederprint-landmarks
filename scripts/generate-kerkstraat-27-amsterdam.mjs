// Kerkstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169242",
  origin: [120792.61,486555.05],
  groundHeight: 44.303,
  groundSamplePoints: [[-3.384,-3.461],[-4.707,-2.108],[-2.06,-4.815],[-4.134,-4.196]],
  groundNapM: 1.313,
  parts: [
  {
    vertices: [
      [-5.065,0.174,-0.55],
      [-0.357,5.143,-0.55],
      [5.135,-0.062,-0.55],
      [0.229,-5.238,-0.55],
      [2.584,-2.754,-0.55],
      [1.516,-3.881,-0.55],
      [-3.641,1.678,-0.55],
      [2.627,2.315,-0.55],
      [2.584,-2.754,13.095],
      [2.584,-2.754,12.784],
      [2.588,-2.313,12.787],
      [2.627,2.315,12.822],
      [2.627,2.315,9.557],
      [-3.641,1.678,15.075],
      [-5.065,0.174,12.251],
      [0.229,-5.238,12.19],
      [-0.357,5.143,10.021],
      [5.135,-0.062,12.861],
      [1.516,-3.881,14.739],
    ],
    faces: [
      [6,5,0],
      [5,3,0],
      [7,6,1],
      [4,7,2],
      [5,6,4],
      [7,4,6],
      [9,10,8],
      [11,12,10],
      [14,6,0],
      [6,14,13],
      [15,0,3],
      [0,15,14],
      [16,1,6],
      [6,13,16],
      [1,16,12],
      [12,7,1],
      [12,11,17],
      [2,7,12],
      [12,17,2],
      [2,17,9],
      [9,4,2],
      [5,18,15],
      [15,3,5],
      [9,8,18],
      [5,4,9],
      [9,18,5],
      [17,11,10],
      [10,9,17],
      [13,14,18],
      [15,18,14],
      [16,13,12],
      [10,12,13],
      [18,8,10],
      [18,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.066,0.189],[0.229,-5.224]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.35,3.31,0.579],[4.8,6.76,0.579],[7.63,9.59,0.579],[10.58,12.54,0.579]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.9,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-27-amsterdam",
  name: "Kerkstraat 27 (Amsterdam)",
  description: "Kerkstraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00165/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
