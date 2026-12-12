// Majanggracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098856",
  origin: [123879.12,487935.03],
  groundHeight: 43.466,
  groundSamplePoints: [[-6.675,1.948],[-6.367,3.0],[-6.982,0.896],[-7.683,2.243]],
  groundNapM: 0.476,
  parts: [
  {
    vertices: [
      [4.849,-3.444,-0.55],
      [4.774,-3.698,-0.55],
      [-5.993,-0.55,-0.55],
      [-4.763,3.659,-0.55],
      [6.004,0.511,-0.55],
      [5.852,-0.01,-0.55],
      [4.798,-3.429,-0.55],
      [4.798,-3.429,14.272],
      [5.852,-0.01,14.259],
      [4.849,-3.444,14.281],
      [6.004,0.511,14.256],
      [-4.763,3.659,12.47],
      [-5.993,-0.55,12.496],
      [4.774,-3.698,14.282],
    ],
    faces: [
      [6,1,2],
      [5,3,4],
      [2,5,6],
      [1,6,0],
      [5,2,3],
      [5,8,6],
      [7,6,8],
      [6,7,0],
      [9,0,7],
      [4,10,5],
      [8,5,10],
      [3,11,4],
      [10,4,11],
      [11,3,2],
      [2,12,11],
      [12,2,1],
      [1,13,12],
      [0,9,1],
      [13,1,9],
      [11,12,8],
      [8,10,11],
      [13,9,7],
      [7,8,12],
      [13,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.764,3.674],[-5.994,-0.535]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.95,0.72],[4.14,6.04,0.65],[7.05,8.96,0.65],[9.97,11.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.52,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-7-amsterdam",
  name: "Majanggracht 7",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02876/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
