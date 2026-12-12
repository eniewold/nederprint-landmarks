// Lindengracht 249 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173273",
  origin: [120509.32,488073.63],
  groundHeight: 43.53,
  groundSamplePoints: [[-3.394,-0.908],[-4.056,1.528],[-2.731,-3.344],[-4.407,-1.184]],
  groundNapM: 0.54,
  parts: [
  {
    vertices: [
      [-0.767,-5.426,-0.55],
      [-3.416,4.318,-0.55],
      [-3.235,4.254,-0.55],
      [-3.261,4.354,-0.55],
      [1.004,5.302,-0.55],
      [3.269,-4.492,-0.55],
      [-0.41,4.988,-0.55],
      [1.336,-4.938,-0.55],
      [-2.196,4.59,-0.55],
      [1.336,-4.938,14.697],
      [3.269,-4.492,12.202],
      [-0.767,-5.426,12.045],
      [-3.261,4.354,12.209],
      [-3.235,4.254,12.209],
      [-3.416,4.318,12.014],
      [1.004,5.302,11.768],
      [-2.196,4.59,13.549],
      [-0.41,4.988,13.59],
      [-0.804,3.033,14.704],
      [-0.804,3.033,13.754],
      [-1.818,3.542,13.663],
      [-0.202,3.862,13.703],
    ],
    faces: [
      [6,4,5],
      [2,0,1],
      [2,3,8],
      [7,6,5],
      [8,0,2],
      [6,7,8],
      [0,8,7],
      [10,7,5],
      [7,10,9],
      [11,0,7],
      [7,9,11],
      [12,3,2],
      [2,13,12],
      [1,14,2],
      [13,2,14],
      [4,15,5],
      [10,5,15],
      [3,12,8],
      [16,8,12],
      [8,16,6],
      [17,6,16],
      [14,1,0],
      [0,11,14],
      [19,20,18],
      [19,18,21],
      [6,17,15],
      [15,4,6],
      [13,16,12],
      [13,14,11],
      [11,9,18],
      [16,13,20],
      [20,11,18],
      [11,20,13],
      [10,15,21],
      [18,9,10],
      [17,21,15],
      [21,18,10],
      [20,19,21],
      [17,16,20],
      [20,21,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.005,5.302],[-3.416,4.318]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.37,0.58],[7.27,9.17,0.58],[10.07,11.96,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.6,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-249-amsterdam",
  name: "Lindengracht 249",
  description: "De gevel aan de waterzijde is circa 4,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01733/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
