// Amstel 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179464",
  origin: [121418.68,486677.53],
  groundHeight: 44.118,
  groundSamplePoints: [[1.169,4.391],[2.738,4.169],[-0.4,4.613],[1.316,5.431]],
  groundNapM: 1.128,
  parts: [
  {
    vertices: [
      [-2.157,3.504,-0.55],
      [4.117,2.615,-0.55],
      [1.673,-4.121,-0.55],
      [-4.085,-1.854,-0.55],
      [-3.736,-0.885,-0.55],
      [-2.47,2.635,-0.55],
      [3.515,0.954,-0.55],
      [2.364,-2.217,-0.55],
      [-4.085,-1.854,13.951],
      [1.673,-4.121,13.817],
      [2.364,-2.217,17.587],
      [3.515,0.954,17.472],
      [4.117,2.615,13.376],
      [-2.157,3.504,13.941],
      [-2.47,2.635,14.813],
      [-2.47,2.635,16.082],
      [-3.736,-0.885,15.432],
      [-3.736,-0.885,15.866],
      [-3.625,-0.992,15.753],
      [-1.825,2.415,16.322],
      [-1.517,1.879,17.433],
      [-2.498,-0.408,17.515],
    ],
    faces: [
      [6,5,0],
      [0,1,6],
      [4,2,3],
      [7,5,6],
      [2,4,7],
      [5,7,4],
      [9,3,2],
      [3,9,8],
      [6,11,7],
      [10,7,11],
      [0,13,12],
      [12,1,0],
      [7,10,9],
      [9,2,7],
      [13,0,5],
      [14,15,13],
      [13,5,14],
      [1,12,6],
      [11,6,12],
      [17,18,16],
      [15,14,19],
      [14,5,4],
      [4,16,14],
      [8,4,3],
      [16,8,17],
      [4,8,16],
      [12,13,19],
      [20,11,19],
      [15,19,13],
      [12,19,11],
      [10,11,20],
      [20,21,10],
      [21,19,18],
      [19,21,20],
      [16,19,14],
      [18,19,16],
      [21,9,10],
      [9,21,18],
      [18,17,8],
      [9,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.117,2.61],[-2.158,3.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.06,0.72],[5.14,7.51,0.58],[8.41,10.78,0.58],[11.68,14.05,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.69,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-8-amsterdam",
  name: "Amstel 8",
  description: "De gevel aan de waterzijde is circa 6,34 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01206/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
