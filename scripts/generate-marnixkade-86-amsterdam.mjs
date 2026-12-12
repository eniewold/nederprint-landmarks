// Marnixkade 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174117",
  origin: [120299.72,487790.23],
  groundHeight: 43.743,
  groundSamplePoints: [[-6.436,2.499],[-5.864,3.952],[-7.009,1.045]],
  groundNapM: 0.753,
  parts: [
  {
    vertices: [
      [-4.03,4.901,-0.55],
      [6.336,0.888,-0.55],
      [4.045,-4.927,-0.55],
      [-6.321,-0.914,-0.55],
      [-5.123,2.127,-0.55],
      [5.242,-1.888,-0.55],
      [-4.03,4.901,13.149],
      [-5.123,2.127,16.986],
      [-6.321,-0.914,12.804],
      [6.336,0.888,13.244],
      [4.045,-4.927,12.904],
      [5.242,-1.888,17.083],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.035,4.911],[-6.325,-0.903]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.49,0.72],[4.57,6.73,0.58],[7.63,9.79,0.58],[10.69,12.85,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.77,
    sill: true,
    ledge: 4.29,
    top: {"center":3.12,"width":5.17,"peak":17.14,"eave":13.62,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-86-amsterdam",
  name: "Marnixkade 86",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00033/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
