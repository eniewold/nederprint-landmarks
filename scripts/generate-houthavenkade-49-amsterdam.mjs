// Houthavenkade 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243795",
  origin: [120360.1,489795.13],
  groundHeight: 43.677,
  groundSamplePoints: [[4.076,-4.874],[4.986,-4.112],[3.165,-5.636],[4.75,-5.68]],
  groundNapM: 0.687,
  parts: [
  {
    vertices: [
      [-5.023,2.321,-0.55],
      [-1.381,5.368,-0.55],
      [5.03,-2.312,-0.55],
      [1.387,-5.361,-0.55],
      [-4.735,1.975,-0.55],
      [-4.017,3.163,-0.55],
      [3.195,-3.848,-0.55],
      [-4.735,1.975,14.728],
      [-4.735,1.975,13.166],
      [1.387,-5.361,14.701],
      [-5.023,2.321,14.465],
      [5.03,-2.312,14.683],
      [-1.381,5.368,14.744],
      [-4.017,3.163,14.678],
      [-4.017,3.163,19.293],
      [3.195,-3.848,17.852],
      [-3.28,2.964,12.947],
      [-3.28,2.964,17.069],
      [-3.28,2.964,18.71],
      [-2.244,2.684,17.89],
    ],
    faces: [
      [5,4,0],
      [6,5,1],
      [1,2,6],
      [4,6,3],
      [4,5,6],
      [8,4,3],
      [8,9,7],
      [9,8,3],
      [8,0,4],
      [0,8,10],
      [1,12,11],
      [11,2,1],
      [13,14,12],
      [1,5,13],
      [13,12,1],
      [9,3,6],
      [6,15,9],
      [17,13,16],
      [17,18,14],
      [13,17,14],
      [11,6,2],
      [6,11,15],
      [18,17,19],
      [0,10,5],
      [13,5,10],
      [8,7,16],
      [17,16,7],
      [12,14,18],
      [15,11,19],
      [12,18,19],
      [12,19,11],
      [8,16,13],
      [13,10,8],
      [15,7,9],
      [7,15,19],
      [7,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.388,-5.363],[5.031,-2.315]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.72],[4.1,5.99,0.65],[7.0,8.9,0.65],[9.91,11.81,0.65],[12.82,14.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.36,
    sill: false,
    ledge: 3.43,
    top: {"center":2.37,"width":3.67,"peak":18.11,"eave":15.21,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "houthavenkade-49-amsterdam",
  name: "Houthavenkade 49",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00885/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
