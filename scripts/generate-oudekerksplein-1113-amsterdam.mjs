// Oudekerksplein 11–13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178474",
  origin: [121656.6,487510.61],
  groundHeight: 44.487,
  groundSamplePoints: [[-4.647,0.237],[-4.345,2.996],[-4.95,-2.523],[-5.691,0.351]],
  groundNapM: 1.497,
  parts: [
  {
    vertices: [
      [3.55,-5.055,-0.55],
      [-3.91,-5.427,-0.55],
      [-2.7,5.613,-0.55],
      [1.531,5.393,-0.55],
      [1.439,6.221,-0.55],
      [2.977,6.431,-0.55],
      [-2.39,5.596,-0.55],
      [3.047,5.046,-0.55],
      [-0.822,-5.273,-0.55],
      [1.439,6.221,4.735],
      [1.531,5.393,5.959],
      [2.977,6.431,4.254],
      [3.047,5.046,6.308],
      [3.047,5.046,5.972],
      [3.55,-5.055,5.002],
      [-2.7,5.613,5.658],
      [-3.91,-5.427,5.552],
      [-0.822,-5.273,9.806],
      [-2.39,5.596,6.089],
      [2.712,5.048,6.341],
      [-0.2,3.166,9.468],
    ],
    faces: [
      [3,4,5],
      [8,7,0],
      [6,1,2],
      [7,3,5],
      [1,6,8],
      [7,8,3],
      [3,8,6],
      [9,4,3],
      [3,10,9],
      [4,9,11],
      [11,5,4],
      [5,11,7],
      [13,7,11],
      [12,13,11],
      [7,13,14],
      [14,0,7],
      [16,2,1],
      [2,16,15],
      [16,1,8],
      [8,17,16],
      [14,8,0],
      [8,14,17],
      [6,18,10],
      [10,3,6],
      [2,15,6],
      [18,6,15],
      [13,12,19],
      [17,14,20],
      [19,20,13],
      [14,13,20],
      [11,9,19],
      [19,12,11],
      [18,20,10],
      [10,19,9],
      [19,10,20],
      [20,18,15],
      [20,16,17],
      [16,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.7,5.609],[-3.91,-5.43]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.86,0.632],[4.05,5.63,0.632]],
    depth: 0.41,
    arch: 0,
    crown: 6.27,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-1113-amsterdam",
  name: "Oudekerksplein 11–13 (Amsterdam)",
  description: "Oudekerksplein 11–13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track12_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
