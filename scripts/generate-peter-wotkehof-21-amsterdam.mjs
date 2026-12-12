// Peter Wotkehof 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239016",
  origin: [128283.13,485741.36],
  groundHeight: 44.683,
  groundSamplePoints: [[5.602,-3.288],[6.378,-3.995]],
  groundNapM: 1.693,
  parts: [
  {
    vertices: [
      [2.076,-5.155,-0.55],
      [-5.445,1.446,-0.55],
      [-2.079,5.146,-0.55],
      [5.447,-1.458,-0.55],
      [3.239,0.479,-0.55],
      [0.69,-3.938,-0.55],
      [2.076,-5.155,6.096],
      [5.447,-1.458,5.971],
      [3.239,0.479,6.018],
      [0.69,-3.938,9.132],
      [0.69,-3.938,6.126],
      [3.239,0.479,9.263],
      [-2.079,5.146,9.221],
      [-5.445,1.446,9.155],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [3,7,0],
      [6,0,7],
      [4,8,7],
      [7,3,4],
      [8,11,10],
      [9,10,11],
      [12,2,1],
      [1,13,12],
      [6,5,0],
      [5,6,10],
      [10,1,5],
      [10,9,13],
      [1,10,13],
      [2,12,8],
      [8,4,2],
      [11,8,12],
      [7,8,10],
      [10,6,7],
      [13,9,11],
      [11,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.447,-1.454],[-2.079,5.15]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.97,
    sill: false,
    ledge: 3.23,
    top: {"center":5.01,"width":8.93,"peak":9.25,"eave":5.82,"form":"tuit","depth":0.17},
  },
  {
    line: [[-2.079,5.15],[-5.446,1.451]],
    margin: 0.4,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.65],[4.02,5.75,0.65],[6.76,8.49,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-21-amsterdam",
  name: "Peter Wotkehof 21",
  description: "De gevel aan de waterzijde is circa 10,01 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000549/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
