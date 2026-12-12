// Bilderdijkkade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012237082",
  origin: [119671.44,487139.05],
  groundHeight: 44.152,
  groundSamplePoints: [[-6.189,-2.224],[-5.464,-3.949],[-6.914,-0.499],[-7.157,-2.631]],
  groundNapM: 1.162,
  parts: [
  {
    vertices: [
      [-6.393,1.747,-0.55],
      [2.67,4.951,-0.55],
      [3.099,3.735,-0.55],
      [4.279,4.153,-0.55],
      [6.341,-1.677,-0.55],
      [-3.494,-5.152,-0.55],
      [6.192,-1.729,-0.55],
      [-1.896,-4.587,-0.55],
      [-4.819,2.304,-0.55],
      [2.441,4.869,-0.55],
      [2.441,4.869,15.182],
      [2.441,4.869,13.007],
      [-4.819,2.304,15.188],
      [2.67,4.951,12.905],
      [-3.494,-5.152,12.819],
      [-1.896,-4.587,15.413],
      [3.099,3.735,12.97],
      [4.279,4.153,12.444],
      [-6.393,1.747,12.633],
      [6.341,-1.677,12.755],
      [6.192,-1.729,12.822],
      [6.192,-1.729,15.407],
    ],
    faces: [
      [8,5,0],
      [2,8,9],
      [9,1,2],
      [6,3,4],
      [5,8,7],
      [7,8,2],
      [3,6,2],
      [7,2,6],
      [8,12,11],
      [11,9,8],
      [10,11,12],
      [9,11,13],
      [13,1,9],
      [14,5,7],
      [7,15,14],
      [1,13,2],
      [16,2,13],
      [2,16,17],
      [17,3,2],
      [18,0,5],
      [5,14,18],
      [3,17,4],
      [19,4,17],
      [19,6,4],
      [6,19,20],
      [0,18,8],
      [12,8,18],
      [20,7,6],
      [20,21,15],
      [7,20,15],
      [11,10,20],
      [21,20,10],
      [15,18,14],
      [18,15,12],
      [12,15,10],
      [21,10,15],
      [16,13,11],
      [19,17,20],
      [16,11,20],
      [16,20,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.394,1.749],[-3.495,-5.151]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.5,0.65],[7.51,9.65,0.65],[10.66,12.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.43,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-3-amsterdam",
  name: "Bilderdijkkade 3",
  description: "De gevel aan de waterzijde is circa 7,48 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02666/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
