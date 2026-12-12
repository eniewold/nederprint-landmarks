// Jacob Catskade 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165917",
  origin: [120224.71,488308.57],
  groundHeight: 43.55,
  groundSamplePoints: [[2.777,-4.972],[3.949,-4.522],[1.605,-5.422],[3.154,-5.952]],
  groundNapM: 0.56,
  parts: [
  {
    vertices: [
      [-0.05,-4.611,-0.55],
      [-4.496,0.236,-0.55],
      [-5.345,1.927,-0.55],
      [1.77,4.657,-0.55],
      [4.637,-2.811,-0.55],
      [-4.496,0.236,15.114],
      [-0.05,-4.611,15.345],
      [-5.345,1.927,15.037],
      [1.77,4.657,14.963],
      [4.637,-2.811,15.296],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,1,0],
      [0,6,5],
      [7,2,1],
      [1,5,7],
      [2,7,8],
      [8,3,2],
      [9,0,4],
      [0,9,6],
      [3,8,4],
      [9,4,8],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.05,-4.611],[4.637,-2.812]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.77,4.45,0.72],[5.0,7.51,0.58],[8.41,10.92,0.58],[11.82,14.34,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.26,
    sill: true,
    ledge: 4.72,
    top: {"center":2.51,"width":3.94,"peak":17.83,"eave":15.11,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-62-amsterdam",
  name: "Jacob Catskade 62",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02074/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
