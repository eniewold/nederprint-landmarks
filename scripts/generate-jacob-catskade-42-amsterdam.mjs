// Jacob Catskade 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166304",
  origin: [120271.44,488328.57],
  groundHeight: 43.542,
  groundSamplePoints: [[2.714,-7.062],[1.545,-7.511],[3.883,-6.613],[3.09,-8.042]],
  groundNapM: 0.552,
  parts: [
  {
    vertices: [
      [4.568,-4.904,-0.55],
      [-0.109,-6.698,-0.55],
      [-4.559,4.896,-0.55],
      [0.118,6.691,-0.55],
      [2.602,-5.658,-0.55],
      [-0.624,-5.354,-0.55],
      [4.568,-4.904,15.274],
      [0.118,6.691,14.78],
      [-0.624,-5.354,13.334],
      [-0.109,-6.698,13.246],
      [-4.559,4.896,14.673],
      [-0.624,-5.354,15.11],
      [2.602,-5.658,13.266],
      [2.602,-5.658,15.229],
    ],
    faces: [
      [5,0,4],
      [4,1,5],
      [5,2,3],
      [0,5,3],
      [3,7,0],
      [6,0,7],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,11,10],
      [2,8,10],
      [2,10,3],
      [7,3,10],
      [11,8,12],
      [12,13,11],
      [12,4,0],
      [12,6,13],
      [6,12,0],
      [9,1,4],
      [4,12,9],
      [10,11,7],
      [6,7,11],
      [13,6,11],
      [12,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.108,-6.699],[4.569,-4.904]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.4,3.48,0.72],[4.41,6.45,0.58],[7.35,9.39,0.58],[10.29,12.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.25,
    sill: true,
    ledge: 4.13,
    top: {"center":2.5,"width":3.93,"peak":15.64,"eave":13.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-42-amsterdam",
  name: "Jacob Catskade 42",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02084/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
