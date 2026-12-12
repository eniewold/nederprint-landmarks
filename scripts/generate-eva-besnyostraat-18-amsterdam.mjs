// Eva Besnyöstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108776",
  origin: [128791.91,485039.83],
  groundHeight: 44.652,
  groundSamplePoints: [[4.262,4.851],[5.22,4.01],[3.304,5.693],[4.955,5.64]],
  groundNapM: 1.662,
  parts: [
  {
    vertices: [
      [1.455,5.516,-0.55],
      [5.286,2.151,-0.55],
      [-1.454,-5.523,-0.55],
      [-5.287,-2.158,-0.55],
      [-3.268,0.141,-0.55],
      [0.3,-3.525,-0.55],
      [1.455,5.516,9.21],
      [-3.268,0.141,6.142],
      [-3.268,0.141,9.116],
      [-2.649,-0.295,6.135],
      [-2.649,-0.295,9.118],
      [-5.287,-2.158,6.276],
      [0.3,-3.525,6.136],
      [0.3,-3.525,9.121],
      [5.286,2.151,9.22],
      [-1.454,-5.523,6.252],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [7,4,3],
      [3,11,7],
      [10,9,12],
      [12,13,10],
      [1,14,12],
      [12,5,1],
      [13,12,14],
      [0,6,1],
      [14,1,6],
      [15,3,2],
      [3,15,11],
      [5,12,2],
      [15,2,12],
      [10,13,14],
      [6,8,10],
      [10,14,6],
      [7,11,9],
      [12,9,15],
      [11,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.287,2.154],[1.455,5.52]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.78,0.65],[6.79,8.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.17,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-18-amsterdam",
  name: "Eva Besnyöstraat 18",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
