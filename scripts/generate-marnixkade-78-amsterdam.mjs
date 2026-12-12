// Marnixkade 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174194",
  origin: [120318.08,487836.83],
  groundHeight: 43.294,
  groundSamplePoints: [[-6.441,2.498],[-7.017,1.037],[-5.866,3.959],[-7.418,2.883]],
  groundNapM: 0.304,
  parts: [
  {
    vertices: [
      [-4.03,4.916,-0.55],
      [6.336,0.902,-0.55],
      [4.034,-4.942,-0.55],
      [-6.332,-0.929,-0.55],
      [-5.084,2.238,-0.55],
      [5.297,-1.738,-0.55],
      [-4.03,4.916,13.591],
      [-5.084,2.238,17.486],
      [4.034,-4.942,13.234],
      [5.297,-1.738,17.542],
      [6.336,0.902,13.701],
      [-6.332,-0.929,13.228],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [11,3,2],
      [2,8,11],
      [6,7,9],
      [9,10,6],
      [7,8,9],
      [8,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.034,4.926],[-6.336,-0.919]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.92,0.72],[5.0,7.27,0.58],[8.17,10.44,0.58],[11.34,13.61,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.25,
    sill: true,
    ledge: 4.44,
    top: {"center":3.14,"width":5.2,"peak":19.83,"eave":14.1,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-78-amsterdam",
  name: "Marnixkade 78",
  description: "De gevel aan de waterzijde is circa 6,28 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00023/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
