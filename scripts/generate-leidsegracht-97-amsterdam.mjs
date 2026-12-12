// Leidsegracht 97 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173459",
  origin: [120563.82,486523.66],
  groundHeight: 43.927,
  groundSamplePoints: [[-3.988,6.041],[-2.375,6.987],[-5.601,5.095],[-3.457,5.136]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-5.999,2.077,-0.55],
      [0.453,5.86,-0.55],
      [5.192,-2.635,-0.55],
      [1.251,-6.129,-0.55],
      [1.209,4.505,-0.55],
      [3.429,-4.199,-0.55],
      [-4.682,0.584,-0.55],
      [0.453,5.86,10.725],
      [-5.999,2.077,10.679],
      [-1.633,2.339,12.918],
      [-1.633,2.339,11.903],
      [-2.714,1.515,11.994],
      [-2.714,1.515,12.243],
      [1.209,4.505,11.349],
      [1.209,4.505,11.664],
      [0.535,3.991,11.721],
      [1.251,-6.129,11.393],
      [3.429,-4.199,12.837],
      [5.192,-2.635,11.805],
      [-4.682,0.584,11.193],
      [-4.682,0.584,11.864],
      [-3.247,1.263,11.959],
    ],
    faces: [
      [6,1,4],
      [4,2,5],
      [5,3,6],
      [1,6,0],
      [4,5,6],
      [0,8,1],
      [7,1,8],
      [11,12,10],
      [9,10,12],
      [13,14,15],
      [9,15,10],
      [1,7,4],
      [13,4,7],
      [14,13,7],
      [16,3,5],
      [5,17,16],
      [18,5,2],
      [5,18,17],
      [4,13,2],
      [18,2,13],
      [8,0,6],
      [19,20,8],
      [8,6,19],
      [11,21,12],
      [20,19,21],
      [19,6,3],
      [3,16,19],
      [9,17,18],
      [18,13,15],
      [15,9,18],
      [7,8,10],
      [15,14,7],
      [21,11,8],
      [20,21,8],
      [10,15,7],
      [10,8,11],
      [17,12,16],
      [17,9,12],
      [19,16,21],
      [21,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.452,5.863],[-6.0,2.079]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.0,0.72],[5.08,7.25,0.58],[8.15,10.33,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.97,
    sill: true,
    ledge: 4.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-97-amsterdam",
  name: "Leidsegracht 97",
  description: "De gevel aan de waterzijde is circa 7,48 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01647/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
