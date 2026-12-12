// Egelantiersgracht 219 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174912",
  origin: [120329.92,487580.54],
  groundHeight: 43.643,
  groundSamplePoints: [[-4.621,13.058],[-3.368,13.492],[-5.874,12.625],[-4.964,14.051]],
  groundNapM: 0.653,
  parts: [
  {
    vertices: [
      [6.686,-10.907,-0.55],
      [1.692,-12.688,-0.55],
      [-6.681,10.906,-0.55],
      [-1.67,12.639,-0.55],
      [4.323,-11.75,-0.55],
      [-1.016,-5.057,-0.55],
      [-2.627,-0.517,-0.55],
      [-4.081,11.805,-0.55],
      [-2.627,-0.517,8.979],
      [-2.627,-0.517,7.155],
      [-1.016,-5.057,7.143],
      [-1.016,-5.057,8.972],
      [-6.681,10.906,7.185],
      [6.686,-10.907,7.382],
      [-1.67,12.639,7.358],
      [1.692,-12.688,7.123],
      [-4.081,11.805,9.815],
      [4.323,-11.75,9.796],
      [-0.751,-0.304,8.913],
      [0.85,-4.801,8.906],
    ],
    faces: [
      [5,4,1],
      [0,5,6],
      [6,2,7],
      [6,3,0],
      [5,0,4],
      [3,6,7],
      [10,6,5],
      [9,11,8],
      [6,10,9],
      [11,9,10],
      [9,2,6],
      [2,9,12],
      [3,14,0],
      [13,0,14],
      [15,5,1],
      [5,15,10],
      [2,12,7],
      [16,7,12],
      [7,16,14],
      [14,3,7],
      [15,1,4],
      [4,17,15],
      [13,4,0],
      [4,13,17],
      [8,18,9],
      [11,10,19],
      [8,11,18],
      [19,18,11],
      [10,15,19],
      [12,9,16],
      [17,19,15],
      [18,16,9],
      [19,17,18],
      [16,18,17],
      [13,14,17],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.674,12.649],[-6.685,10.916]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.18,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.82,
    sill: true,
    ledge: 4.73,
    top: {"center":2.65,"width":4.22,"peak":11.42,"eave":7.67,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-219-amsterdam",
  name: "Egelantiersgracht 219",
  description: "De gevel aan de waterzijde is circa 5,3 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
