// Binnen Dommersstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169519",
  origin: [120845.29,488478.47],
  groundHeight: 43.912,
  groundSamplePoints: [[-2.994,-3.281],[-1.467,-4.7],[-4.522,-1.862],[-3.709,-4.05]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [-1.048,5.102,-0.55],
      [5.159,-0.467,-0.55],
      [0.979,-5.127,-0.55],
      [-5.128,0.55,-0.55],
      [3.062,-2.806,-0.55],
      [-2.607,-1.793,-0.55],
      [-4.217,1.566,-0.55],
      [-3.038,2.881,-0.55],
      [0.979,-5.127,6.682],
      [3.062,-2.806,10.524],
      [-4.217,1.566,8.379],
      [-5.128,0.55,8.473],
      [-2.607,-1.793,6.691],
      [-2.607,-1.793,8.431],
      [-3.038,2.881,10.556],
      [-1.918,-0.605,8.343],
      [5.159,-0.467,6.646],
      [-1.048,5.102,6.873],
    ],
    faces: [
      [5,4,2],
      [5,3,6],
      [7,0,1],
      [7,4,5],
      [5,6,7],
      [4,7,1],
      [4,9,8],
      [8,2,4],
      [10,6,3],
      [3,11,10],
      [12,3,5],
      [12,13,11],
      [3,12,11],
      [10,7,6],
      [7,10,14],
      [12,15,13],
      [8,5,2],
      [5,8,12],
      [0,17,16],
      [16,1,0],
      [17,0,7],
      [7,14,17],
      [1,16,4],
      [9,4,16],
      [10,11,15],
      [13,15,11],
      [12,8,15],
      [14,10,15],
      [9,15,8],
      [9,14,15],
      [17,14,16],
      [9,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.979,-5.13],[5.159,-0.471]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.36,0.651],[4.55,6.63,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.27,
    sill: false,
    ledge: 3.88,
    top: {"center":3.13,"width":5.18,"peak":10.19,"eave":7.12,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.13,0.546],[0.979,-5.13]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.37,0.622],[4.56,6.65,0.622]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-14-amsterdam",
  name: "Binnen Dommersstraat 14 (Amsterdam)",
  description: "Binnen Dommersstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
