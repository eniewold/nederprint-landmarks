// Annie Boshof 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252083",
  origin: [129385.35,484589.99],
  groundHeight: 44.762,
  groundSamplePoints: [[-5.92,5.202],[-5.036,6.21],[-6.804,4.194],[-6.709,5.894]],
  groundNapM: 1.772,
  parts: [
  {
    vertices: [
      [-6.672,2.296,-0.55],
      [-3.136,6.329,-0.55],
      [6.138,-1.82,-0.55],
      [6.011,-1.948,-0.55],
      [6.559,-2.438,-0.55],
      [3.142,-6.327,-0.55],
      [0.393,3.227,-0.55],
      [-2.371,-1.484,-0.55],
      [0.393,3.227,9.556],
      [0.393,3.227,6.674],
      [-1.375,-0.311,6.669],
      [-1.375,-0.311,9.557],
      [-3.136,6.329,6.647],
      [-2.371,-1.484,9.553],
      [-2.371,-1.484,6.664],
      [3.142,-6.327,9.641],
      [-6.672,2.296,6.632],
      [6.559,-2.438,9.656],
      [6.011,-1.948,9.647],
      [6.138,-1.82,9.647],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [6,7,0],
      [0,1,6],
      [7,3,5],
      [3,7,6],
      [11,9,10],
      [9,11,8],
      [1,12,6],
      [9,6,12],
      [14,7,5],
      [14,15,13],
      [15,14,5],
      [16,0,7],
      [7,14,16],
      [13,10,14],
      [10,13,11],
      [16,1,0],
      [1,16,12],
      [4,17,15],
      [15,5,4],
      [3,18,4],
      [17,4,18],
      [2,19,18],
      [18,3,2],
      [9,8,19],
      [2,6,9],
      [9,19,2],
      [10,9,12],
      [16,14,10],
      [10,12,16],
      [15,17,18],
      [11,13,15],
      [19,8,18],
      [11,15,18],
      [11,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.137,6.328],[-6.673,2.296]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.6,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-7-amsterdam",
  name: "Annie Boshof 7",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04538/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
