// Marnixkade 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169808",
  origin: [120218.28,487583.83],
  groundHeight: 43.584,
  groundSamplePoints: [[-6.222,2.422],[-6.601,1.438],[-5.843,3.406],[-7.202,2.8]],
  groundNapM: 0.594,
  parts: [
  {
    vertices: [
      [4.158,-3.947,-0.55],
      [-5.717,-0.041,-0.55],
      [-4.2,3.896,-0.55],
      [5.711,0.078,-0.55],
      [-0.088,2.312,-0.55],
      [-1.584,-1.676,-0.55],
      [-0.088,2.312,17.605],
      [-4.2,3.896,13.961],
      [5.711,0.078,12.452],
      [-5.717,-0.041,14.016],
      [-1.584,-1.676,17.692],
      [4.158,-3.947,12.573],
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
      [7,2,1],
      [1,9,7],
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
    line: [[-4.204,3.905],[-5.721,-0.031]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,7.33,0.58],[8.23,10.53,0.58],[11.43,13.73,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.37,
    sill: true,
    ledge: 4.48,
    top: {"center":2.11,"width":3.14,"peak":18.51,"eave":14.22,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-112-amsterdam",
  name: "Marnixkade 112",
  description: "De gevel aan de waterzijde is circa 4,22 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00078/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
