// Lange Niezel 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171425",
  origin: [121752.64,487545.75],
  groundHeight: 43.715,
  groundSamplePoints: [[4.875,7.579],[3.858,8.184],[5.892,6.974],[5.412,8.481]],
  groundNapM: 0.725,
  parts: [
  {
    vertices: [
      [2.152,7.631,-0.55],
      [6.219,5.213,-0.55],
      [-1.909,-7.478,-0.55],
      [-6.308,-5.168,-0.55],
      [-5.312,-3.66,-0.55],
      [-1.103,-6.22,-0.55],
      [-5.653,-5.513,-0.55],
      [2.152,7.631,11.716],
      [-5.312,-3.66,3.896],
      [-5.312,-3.66,11.526],
      [-4.696,-4.035,3.877],
      [-4.696,-4.035,11.53],
      [-4.696,-4.035,3.025],
      [-1.103,-6.22,3.073],
      [-1.103,-6.22,11.553],
      [6.219,5.213,11.743],
      [-6.308,-5.168,4.024],
      [-5.653,-5.513,2.883],
      [-5.653,-5.513,4.002],
      [-1.909,-7.478,2.952],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [4,6,3],
      [0,5,4],
      [6,4,5],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [10,12,13],
      [10,14,11],
      [14,10,13],
      [0,7,1],
      [15,1,7],
      [1,15,13],
      [13,5,1],
      [14,13,15],
      [8,4,3],
      [3,16,8],
      [17,3,6],
      [17,18,16],
      [3,17,16],
      [5,13,19],
      [19,2,5],
      [17,6,2],
      [2,19,17],
      [12,10,18],
      [18,17,12],
      [9,11,7],
      [15,7,14],
      [11,14,7],
      [8,16,18],
      [18,10,8],
      [19,13,12],
      [12,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.219,5.209],[2.151,7.628]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.25,0.512],[5.33,7.73,0.512],[8.63,11.04,0.512]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.68,
    sill: true,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-26-amsterdam",
  name: "Lange Niezel 26 (Amsterdam)",
  description: "Lange Niezel 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track09_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
