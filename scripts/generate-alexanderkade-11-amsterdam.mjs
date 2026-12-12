// Alexanderkade 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170794",
  origin: [123251.67,486309.37],
  groundHeight: 44.101,
  groundSamplePoints: [[1.611,-6.967],[2.979,-6.679],[0.244,-7.254],[1.827,-7.994]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [4.065,-5.071,-0.55],
      [-1.405,-6.22,-0.55],
      [-4.271,5.148,-0.55],
      [1.73,5.879,-0.55],
      [-1.405,-6.22,14.353],
      [4.065,-5.071,14.264],
      [1.73,5.879,14.46],
      [-4.271,5.148,14.565],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.401,-6.22],[4.069,-5.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.92,0.72],[5.0,7.27,0.58],[8.17,10.44,0.58],[11.34,13.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.25,
    sill: true,
    ledge: 4.44,
    top: {"center":2.79,"width":4.51,"peak":16.83,"eave":14.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-11-amsterdam",
  name: "Alexanderkade 11",
  description: "De gevel aan de waterzijde is circa 5,59 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
