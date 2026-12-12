// Marnixkade 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174193",
  origin: [120315.79,487831.0],
  groundHeight: 43.395,
  groundSamplePoints: [[-6.441,2.492],[-7.01,1.037],[-5.872,3.947],[-7.419,2.874]],
  groundNapM: 0.405,
  parts: [
  {
    vertices: [
      [6.324,0.888,-0.55],
      [5.802,-0.44,-0.55],
      [5.033,-1.638,-0.55],
      [5.29,-1.737,-0.55],
      [4.033,-4.927,-0.55],
      [-6.316,-0.921,-0.55],
      [-4.042,4.901,-0.55],
      [-5.072,2.263,-0.55],
      [-4.042,4.901,13.543],
      [-5.072,2.263,17.444],
      [5.033,-1.638,17.457],
      [5.802,-0.44,15.536],
      [-6.316,-0.921,13.197],
      [6.324,0.888,13.571],
      [4.033,-4.927,13.197],
      [5.29,-1.737,17.457],
    ],
    faces: [
      [1,6,0],
      [6,1,2],
      [2,3,4],
      [2,5,7],
      [6,2,7],
      [5,2,4],
      [8,6,7],
      [7,9,8],
      [1,11,2],
      [10,2,11],
      [12,7,5],
      [7,12,9],
      [6,8,0],
      [13,0,8],
      [12,5,4],
      [4,14,12],
      [0,13,1],
      [11,1,13],
      [3,15,14],
      [14,4,3],
      [2,10,15],
      [15,3,2],
      [9,10,8],
      [13,8,11],
      [11,8,10],
      [14,10,9],
      [9,12,14],
      [10,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.046,4.911],[-6.321,-0.91]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.63,0.72],[4.71,6.97,0.58],[7.87,10.13,0.58],[11.03,13.29,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.21,
    sill: true,
    ledge: 4.43,
    top: {"center":3.12,"width":5.17,"peak":17.59,"eave":14.06,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-79-amsterdam",
  name: "Marnixkade 79",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00025/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
