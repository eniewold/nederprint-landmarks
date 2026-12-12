// Hugo de Grootkade 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153239",
  origin: [119912.3,487295.82],
  groundHeight: 44.441,
  groundSamplePoints: [[-2.402,7.357],[-0.869,7.857],[-3.936,6.857],[-2.728,8.355]],
  groundNapM: 1.451,
  parts: [
  {
    vertices: [
      [-5.05,5.07,-0.55],
      [1.083,7.07,-0.55],
      [5.041,-5.067,-0.55],
      [-1.09,-7.068,-0.55],
      [-1.781,-4.952,-0.55],
      [-0.115,6.679,-0.55],
      [4.73,-4.112,-0.55],
      [4.73,-4.112,14.603],
      [1.083,7.07,14.511],
      [-0.115,6.679,17.231],
      [-5.05,5.07,17.3],
      [-1.09,-7.068,14.473],
      [5.041,-5.067,14.317],
      [4.73,-4.112,15.89],
      [-1.781,-4.952,17.297],
      [-1.781,-4.952,17.962],
      [-0.297,-4.904,17.278],
      [4.262,-4.374,15.74],
      [3.312,-3.698,17.227],
    ],
    faces: [
      [5,4,0],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [1,8,6],
      [7,6,8],
      [5,9,8],
      [8,1,5],
      [0,10,9],
      [9,5,0],
      [12,3,2],
      [3,12,11],
      [7,13,12],
      [2,6,12],
      [7,12,6],
      [14,0,4],
      [0,14,10],
      [15,16,14],
      [7,17,13],
      [11,4,3],
      [14,11,15],
      [4,11,14],
      [10,14,16],
      [18,9,16],
      [10,16,9],
      [9,18,8],
      [7,8,18],
      [17,7,18],
      [17,11,12],
      [12,13,17],
      [11,18,16],
      [11,16,15],
      [18,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.083,7.074],[-5.05,5.073]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.6,0.65],[7.61,9.82,0.65],[10.83,13.03,0.65],[14.04,16.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.88,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-9-amsterdam",
  name: "Hugo de Grootkade 9",
  description: "De gevel aan de waterzijde is circa 6,45 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track39_Sphere_00046/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
