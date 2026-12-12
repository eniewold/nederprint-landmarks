// Geldersekade 116 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170934",
  origin: [121853.54,487397.6],
  groundHeight: 44.624,
  groundSamplePoints: [[6.605,-3.106],[6.912,-2.101],[6.297,-4.111],[7.609,-3.413]],
  groundNapM: 1.634,
  parts: [
  {
    vertices: [
      [-6.24,0.914,-0.55],
      [-4.34,4.605,-0.55],
      [5.928,-0.698,-0.55],
      [4.699,-4.717,-0.55],
      [-3.688,-0.399,-0.55],
      [-1.743,3.263,-0.55],
      [5.383,-2.48,-0.55],
      [-4.34,4.605,4.123],
      [-6.24,0.914,4.314],
      [-2.429,1.757,12.687],
      [-2.429,1.757,4.046],
      [-3.126,0.226,4.119],
      [-3.126,0.226,10.093],
      [-1.743,3.263,3.974],
      [5.928,-0.698,9.456],
      [-1.743,3.263,9.839],
      [4.699,-4.717,9.059],
      [5.383,-2.48,12.605],
      [-3.688,-0.399,4.167],
      [-3.688,-0.399,8.833],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,4],
      [4,1,5],
      [5,6,4],
      [7,1,0],
      [0,8,7],
      [12,10,11],
      [10,12,9],
      [1,7,13],
      [13,5,1],
      [13,15,14],
      [2,5,13],
      [13,14,2],
      [6,17,16],
      [16,3,6],
      [2,14,6],
      [17,6,14],
      [18,0,4],
      [0,18,8],
      [19,11,18],
      [11,19,12],
      [15,13,10],
      [10,9,15],
      [18,4,3],
      [18,16,19],
      [16,18,3],
      [18,11,8],
      [7,8,10],
      [10,13,7],
      [11,10,8],
      [17,14,15],
      [15,9,17],
      [9,16,17],
      [16,9,12],
      [16,12,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.699,-4.721],[5.929,-0.701]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.73,0.72],[4.81,6.8,0.58],[7.7,9.68,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.32,
    sill: true,
    ledge: 4.25,
    top: {"center":2.1,"width":3.12,"peak":12.71,"eave":10.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-116-amsterdam",
  name: "Geldersekade 116",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00515/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
