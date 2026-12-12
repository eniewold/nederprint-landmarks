// Govert Flinckstraat 2–30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125391",
  origin: [120940.24,485230.02],
  groundHeight: 43.45,
  groundSamplePoints: [[-8.22,-0.786],[-8.11,5.259],[-8.33,-6.831],[-9.27,-0.767]],
  groundNapM: 0.46,
  parts: [
  {
    vertices: [
      [-7.09,-12.915,-0.55],
      [-6.65,11.264,-0.55],
      [6.37,12.384,-0.55],
      [7.354,0.927,-0.55],
      [6.961,-10.258,-0.55],
      [6.472,11.193,-0.55],
      [-4.702,-12.464,-0.55],
      [-6.153,11.307,-0.55],
      [6.37,12.384,11.701],
      [-6.153,11.307,11.552],
      [4.111,10.451,14.323],
      [4.111,10.451,11.764],
      [-6.153,11.307,11.757],
      [-6.153,11.307,14.4],
      [7.354,0.927,14.289],
      [6.472,11.193,11.764],
      [6.472,11.193,14.307],
      [-4.702,-12.464,11.73],
      [-4.702,-12.464,14.364],
      [-6.65,11.264,11.766],
      [-7.09,-12.915,11.773],
      [6.961,-10.258,14.28],
    ],
    faces: [
      [6,3,4],
      [1,6,0],
      [6,1,7],
      [7,2,5],
      [6,7,3],
      [3,7,5],
      [7,9,2],
      [8,2,9],
      [12,13,10],
      [11,9,12],
      [12,10,11],
      [15,16,14],
      [3,5,15],
      [15,14,3],
      [11,10,16],
      [16,15,11],
      [18,12,17],
      [12,18,13],
      [1,19,9],
      [9,7,1],
      [12,9,19],
      [19,1,0],
      [0,20,19],
      [3,14,21],
      [21,4,3],
      [17,0,6],
      [0,17,20],
      [17,6,4],
      [17,21,18],
      [21,17,4],
      [2,8,5],
      [15,5,8],
      [12,19,17],
      [20,17,19],
      [10,13,14],
      [14,16,10],
      [18,21,14],
      [18,14,13],
      [9,11,8],
      [15,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.65,11.279],[-7.09,-12.9]],
    margin: 0.24,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,2.75,0.72],[3.94,5.65,0.65],[6.66,8.36,0.65],[9.37,11.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.72,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "govert-flinckstraat-230-amsterdam",
  name: "Govert Flinckstraat 2–30",
  description: "De gevel aan de waterzijde is circa 24,18 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00449/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
