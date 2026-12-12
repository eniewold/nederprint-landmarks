// Jacob Catskade 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164667",
  origin: [120257.45,488323.15],
  groundHeight: 43.553,
  groundSamplePoints: [[2.696,-7.018],[3.863,-6.57],[1.529,-7.466],[3.072,-7.998]],
  groundNapM: 0.563,
  parts: [
  {
    vertices: [
      [4.545,-4.861,-0.55],
      [-0.123,-6.652,-0.55],
      [-4.542,4.857,-0.55],
      [0.126,6.65,-0.55],
      [2.088,-5.805,-0.55],
      [-0.606,-5.392,-0.55],
      [0.126,6.65,14.64],
      [-4.542,4.857,14.668],
      [-0.606,-5.392,12.84],
      [-0.606,-5.392,14.986],
      [-0.123,-6.652,12.768],
      [4.545,-4.861,14.996],
      [2.088,-5.805,12.723],
      [2.088,-5.805,15.011],
      [2.129,-5.729,12.725],
      [2.129,-5.729,15.009],
    ],
    faces: [
      [5,3,0],
      [5,4,1],
      [3,5,2],
      [4,5,0],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [10,5,1],
      [5,10,8],
      [3,6,0],
      [11,0,6],
      [12,1,4],
      [1,12,10],
      [12,4,0],
      [12,11,13],
      [11,12,0],
      [15,8,14],
      [8,15,9],
      [15,14,12],
      [12,13,15],
      [8,10,12],
      [12,14,8],
      [7,9,6],
      [11,6,9],
      [15,13,11],
      [15,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.122,-6.653],[4.546,-4.862]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.73,0.72],[4.25,6.17,0.58],[7.07,9.0,0.58],[9.9,11.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.75,
    sill: true,
    ledge: 3.97,
    top: {"center":2.5,"width":3.92,"peak":16.17,"eave":12.6,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-48-amsterdam",
  name: "Jacob Catskade 48",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02081/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
