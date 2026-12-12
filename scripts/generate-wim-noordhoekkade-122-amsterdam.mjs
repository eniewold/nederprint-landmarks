// Wim Noordhoekkade 122 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241938",
  origin: [129422.08,484693.71],
  groundHeight: 45.286,
  groundSamplePoints: [[4.227,4.041],[4.833,3.009],[3.621,5.074],[5.133,4.573]],
  groundNapM: 2.296,
  parts: [
  {
    vertices: [
      [-1.191,-4.937,-0.55],
      [-4.833,-1.744,-0.55],
      [-3.88,-0.658,-0.55],
      [-3.655,-0.854,-0.55],
      [1.851,5.425,-0.55],
      [4.275,1.294,-0.55],
      [-1.063,-4.793,-0.55],
      [-2.95,-0.051,-0.55],
      [-1.191,-4.937,9.853],
      [-1.063,-4.793,9.86],
      [-1.002,-3.576,12.892],
      [-1.002,-3.576,9.853],
      [-1.063,-4.793,12.905],
      [1.851,5.425,12.777],
      [-2.95,-0.051,9.696],
      [-2.95,-0.051,12.868],
      [4.275,1.294,12.805],
      [-3.655,-0.854,9.658],
      [-3.88,-0.658,9.642],
      [-4.833,-1.744,9.591],
    ],
    faces: [
      [6,0,1],
      [1,2,3],
      [7,4,5],
      [3,6,1],
      [6,7,5],
      [7,6,3],
      [6,9,8],
      [8,0,6],
      [10,11,9],
      [9,12,10],
      [14,4,7],
      [14,15,13],
      [4,14,13],
      [5,16,9],
      [9,6,5],
      [12,9,16],
      [4,13,5],
      [16,5,13],
      [2,18,3],
      [17,3,18],
      [17,7,3],
      [7,17,14],
      [19,2,1],
      [2,19,18],
      [19,1,0],
      [0,8,19],
      [15,14,11],
      [11,10,15],
      [16,13,15],
      [10,12,16],
      [16,15,10],
      [8,9,11],
      [18,19,17],
      [11,14,17],
      [8,11,19],
      [11,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.274,1.293],[1.851,5.424]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.16,0.65],[7.17,9.13,0.65],[10.14,12.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.75,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-122-amsterdam",
  name: "Wim Noordhoekkade 122",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01833/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
