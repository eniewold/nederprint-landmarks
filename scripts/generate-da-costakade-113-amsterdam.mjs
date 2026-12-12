// Da Costakade 113 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155539",
  origin: [119992.13,486906.29],
  groundHeight: 44.132,
  groundSamplePoints: [[-7.471,-2.949],[-7.91,-1.899],[-7.033,-3.999],[-8.44,-3.353]],
  groundNapM: 1.142,
  parts: [
  {
    vertices: [
      [-5.348,-4.531,-0.55],
      [-7.101,-0.331,-0.55],
      [4.232,4.236,-0.55],
      [5.244,1.766,-0.55],
      [7.774,2.845,-0.55],
      [8.394,1.176,-0.55],
      [5.493,1.872,-0.55],
      [6.266,0.291,-0.55],
      [-7.101,-0.331,14.384],
      [-5.348,-4.531,14.397],
      [7.774,2.845,11.499],
      [5.493,1.872,11.595],
      [6.266,0.291,11.612],
      [8.394,1.176,11.523],
      [5.244,1.766,13.679],
      [4.232,4.236,13.67],
      [5.493,1.872,13.663],
      [6.266,0.291,13.661],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [6,11,10],
      [10,4,6],
      [13,7,5],
      [7,13,12],
      [4,10,5],
      [13,5,10],
      [2,15,3],
      [14,3,15],
      [3,14,11],
      [11,6,3],
      [16,11,14],
      [1,8,15],
      [15,2,1],
      [12,0,7],
      [12,17,9],
      [0,12,9],
      [11,16,12],
      [17,12,16],
      [8,9,14],
      [14,15,8],
      [17,16,14],
      [17,14,9],
      [13,10,12],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.102,-0.329],[-5.349,-4.529]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.67,0.72],[4.75,7.04,0.58],[7.94,10.22,0.58],[11.12,13.41,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.33,
    sill: true,
    ledge: 4.47,
    top: {"center":2.28,"width":3.47,"peak":16.72,"eave":14.18,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-113-amsterdam",
  name: "Da Costakade 113",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00949/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
