// Willy Pétillonstraat 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099393",
  origin: [115770.17,488216.04],
  groundHeight: 42.185,
  groundSamplePoints: [[0.277,5.038],[-1.749,4.999],[2.304,5.077],[0.257,6.088]],
  groundNapM: -0.805,
  parts: [
  {
    vertices: [
      [-3.662,3.492,-0.55],
      [-3.664,3.61,-0.55],
      [4.354,3.765,-0.55],
      [4.456,-1.464,-0.55],
      [1.624,-4.413,-0.55],
      [-3.588,-4.517,-0.55],
      [-3.75,3.493,-0.55],
      [0.045,-4.444,-0.55],
      [1.567,-1.541,-0.55],
      [-3.664,3.61,5.74],
      [-3.662,3.492,5.739],
      [4.354,3.765,5.842],
      [1.567,-1.541,5.771],
      [1.567,-1.541,2.839],
      [4.456,-1.464,5.808],
      [-3.75,3.493,5.738],
      [-3.588,-4.517,5.686],
      [1.624,-4.413,3.033],
      [0.045,-4.444,5.732],
      [0.045,-4.444,3.181],
      [-0.487,-2.066,3.064],
      [-0.487,-2.066,5.741],
    ],
    faces: [
      [0,5,6],
      [0,1,2],
      [2,3,8],
      [8,4,7],
      [8,5,0],
      [0,2,8],
      [5,8,7],
      [10,1,0],
      [1,10,9],
      [1,9,2],
      [11,2,9],
      [13,8,3],
      [13,14,12],
      [14,13,3],
      [2,11,14],
      [14,3,2],
      [16,6,5],
      [6,16,15],
      [8,13,4],
      [17,4,13],
      [20,21,19],
      [18,19,21],
      [17,7,4],
      [7,17,19],
      [6,15,0],
      [10,0,15],
      [19,5,7],
      [19,18,16],
      [5,19,16],
      [12,20,13],
      [20,12,21],
      [16,18,21],
      [10,15,21],
      [11,9,10],
      [12,14,11],
      [16,21,15],
      [12,11,10],
      [10,21,12],
      [19,17,20],
      [13,20,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.357,3.766],[-3.75,3.61]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.72,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "willy-petillonstraat-16-amsterdam",
  name: "Willy Pétillonstraat 16",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_11-19-33_00633/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
