// Nicolaas Witsenkade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179376",
  origin: [121442.71,485730.05],
  groundHeight: 43.581,
  groundSamplePoints: [[-1.114,-8.636],[0.496,-8.796],[-2.724,-8.477],[-1.217,-9.681]],
  groundNapM: 0.591,
  parts: [
  {
    vertices: [
      [2.24,-7.609,-0.55],
      [-4.2,-6.973,-0.55],
      [-2.911,5.562,-0.55],
      [0.79,5.182,-0.55],
      [1.227,9.421,-0.55],
      [3.962,9.139,-0.55],
      [3.461,4.269,-0.55],
      [-2.942,5.262,-0.55],
      [1.227,9.421,15.595],
      [0.79,5.182,15.558],
      [3.962,9.139,15.513],
      [3.461,4.269,15.471],
      [-2.911,5.562,15.669],
      [-2.942,5.262,15.666],
      [-4.2,-6.973,18.577],
      [2.24,-7.609,18.643],
      [3.461,4.269,18.664],
      [-2.942,5.262,18.599],
    ],
    faces: [
      [3,4,5],
      [3,0,1],
      [3,7,2],
      [3,5,6],
      [3,1,7],
      [0,3,6],
      [9,4,3],
      [4,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,11],
      [11,6,5],
      [2,12,9],
      [9,3,2],
      [13,2,7],
      [2,13,12],
      [14,1,0],
      [0,15,14],
      [11,16,15],
      [0,6,11],
      [11,15,0],
      [13,7,1],
      [13,14,17],
      [14,13,1],
      [13,17,16],
      [16,11,13],
      [14,15,16],
      [16,17,14],
      [9,12,13],
      [10,8,9],
      [9,13,11],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.201,-6.975],[2.239,-7.611]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.37,0.72],[4.45,6.42,0.58],[7.32,9.29,0.58],[10.19,12.16,0.58],[13.06,15.04,0.58],[15.94,17.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.55,
    sill: true,
    ledge: 3.89,
    top: {"center":3.24,"width":5.39,"peak":20.94,"eave":18.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-14-amsterdam",
  name: "Nicolaas Witsenkade 14",
  description: "De gevel aan de waterzijde is circa 6,47 m breed met tuitgevel. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00825/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
