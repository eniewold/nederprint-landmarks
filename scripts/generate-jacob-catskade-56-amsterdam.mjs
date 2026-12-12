// Jacob Catskade 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157892",
  origin: [120239.08,488315.24],
  groundHeight: 43.531,
  groundSamplePoints: [[2.407,-6.269],[1.247,-6.714],[3.567,-5.824],[2.783,-7.249]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [-4.238,4.111,-0.55],
      [0.401,5.89,-0.55],
      [4.242,-4.117,-0.55],
      [-0.397,-5.899,-0.55],
      [0.401,5.89,15.026],
      [-4.238,4.111,14.957],
      [4.242,-4.117,15.355],
      [-0.397,-5.899,15.285],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.397,-5.899],[4.243,-4.118]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.92,0.72],[5.0,7.51,0.58],[8.41,10.92,0.58],[11.82,14.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.25,
    sill: true,
    ledge: 4.72,
    top: {"center":2.49,"width":3.89,"peak":18.0,"eave":15.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-56-amsterdam",
  name: "Jacob Catskade 56",
  description: "De gevel aan de waterzijde is circa 4,97 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02077/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
