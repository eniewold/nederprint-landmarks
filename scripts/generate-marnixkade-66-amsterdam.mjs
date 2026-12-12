// Marnixkade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173510",
  origin: [120404.9,488058.28],
  groundHeight: 43.76,
  groundSamplePoints: [[-5.986,2.338],[-5.398,3.866],[-6.574,0.81],[-6.966,2.715]],
  groundNapM: 0.77,
  parts: [
  {
    vertices: [
      [-3.55,4.909,-0.55],
      [5.952,1.155,-0.55],
      [3.499,-4.879,-0.55],
      [-5.902,-1.203,-0.55],
      [4.821,-1.629,-0.55],
      [-5.611,-0.444,-0.55],
      [-3.714,4.486,-0.55],
      [5.952,1.155,13.566],
      [-3.55,4.909,13.562],
      [-5.611,-0.444,13.67],
      [-5.902,-1.203,12.657],
      [3.499,-4.879,12.816],
      [4.821,-1.629,17.191],
      [-3.714,4.486,13.73],
      [-3.714,4.486,14.109],
      [-2.998,3.265,15.162],
      [-2.16,1.165,17.147],
    ],
    faces: [
      [6,1,4],
      [5,2,3],
      [4,5,6],
      [1,6,0],
      [2,5,4],
      [0,8,1],
      [7,1,8],
      [10,5,3],
      [5,10,9],
      [10,3,2],
      [2,11,10],
      [1,7,4],
      [12,4,7],
      [4,12,11],
      [11,2,4],
      [8,0,6],
      [13,14,8],
      [8,6,13],
      [14,13,15],
      [9,6,5],
      [6,9,13],
      [11,16,9],
      [9,10,11],
      [16,11,12],
      [7,8,15],
      [16,12,15],
      [14,15,8],
      [7,15,12],
      [15,9,16],
      [9,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.55,4.909],[-5.902,-1.203]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,7.15,0.58],[8.05,10.27,0.58],[11.17,13.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.03,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-66-amsterdam",
  name: "Marnixkade 66",
  description: "De gevel aan de waterzijde is circa 6,55 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02540/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
