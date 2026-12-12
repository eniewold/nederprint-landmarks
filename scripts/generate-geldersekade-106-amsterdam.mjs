// Geldersekade 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182307",
  origin: [121860.47,487418.27],
  groundHeight: 44.493,
  groundSamplePoints: [[5.765,-2.5],[5.443,-3.557],[6.088,-1.442],[6.77,-2.806]],
  groundNapM: 1.503,
  parts: [
  {
    vertices: [
      [3.828,-4.217,-0.55],
      [-5.199,0.046,-0.55],
      [-3.739,4.195,-0.55],
      [5.119,0.012,-0.55],
      [4.482,-2.073,-0.55],
      [-4.477,2.097,-0.55],
      [4.482,-2.073,15.844],
      [5.119,0.012,12.659],
      [-4.477,2.097,15.755],
      [-5.199,0.046,11.965],
      [-3.739,4.195,12.49],
      [3.828,-4.217,11.96],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [11,1,0],
      [1,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,10],
      [7,10,6],
      [11,6,8],
      [8,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.829,-4.221],[5.119,0.009]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.57,0.72],[4.05,5.61,0.58],[6.66,8.22,0.58],[9.12,10.67,0.58],[11.57,13.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.48,
    sill: true,
    ledge: 3.37,
    top: {"center":2.21,"width":3.34,"peak":15.87,"eave":13.33,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-106-amsterdam",
  name: "Geldersekade 106",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00511/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
