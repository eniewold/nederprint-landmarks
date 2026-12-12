// Annie Boshof 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252088",
  origin: [129403.04,484610.16],
  groundHeight: 44.822,
  groundSamplePoints: [[-5.888,5.234],[-4.991,6.279],[-6.785,4.188],[-6.685,5.918]],
  groundNapM: 1.832,
  parts: [
  {
    vertices: [
      [-3.069,6.447,-0.55],
      [-0.878,4.521,-0.55],
      [-0.975,4.412,-0.55],
      [6.691,-2.324,-0.55],
      [3.153,-6.354,-0.55],
      [-6.657,2.264,-0.55],
      [-3.293,6.09,-0.55],
      [-3.341,6.132,-0.55],
      [-0.557,4.045,-0.55],
      [-4.739,0.58,-0.55],
      [-0.878,4.521,6.697],
      [-3.069,6.447,6.656],
      [-3.341,6.132,6.655],
      [-3.293,6.09,6.656],
      [-6.657,2.264,6.635],
      [-0.975,4.412,6.696],
      [3.153,-6.354,9.522],
      [6.691,-2.324,9.659],
      [-4.739,0.58,6.671],
      [-4.739,0.58,9.938],
      [-0.557,4.045,10.042],
      [-0.557,4.045,6.704],
    ],
    faces: [
      [6,1,2],
      [8,3,4],
      [9,5,6],
      [6,7,0],
      [9,8,4],
      [2,9,6],
      [1,6,0],
      [8,9,2],
      [0,11,1],
      [10,1,11],
      [12,0,7],
      [0,12,11],
      [12,7,6],
      [6,13,12],
      [14,6,5],
      [6,14,13],
      [1,10,15],
      [15,2,1],
      [3,17,16],
      [16,4,3],
      [14,5,9],
      [9,18,14],
      [18,9,4],
      [18,16,19],
      [16,18,4],
      [18,19,21],
      [20,21,19],
      [2,15,8],
      [21,8,15],
      [21,20,17],
      [3,8,21],
      [21,17,3],
      [14,18,13],
      [11,12,13],
      [15,10,13],
      [21,15,18],
      [11,13,10],
      [15,13,18],
      [19,16,20],
      [17,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.07,6.446],[-6.657,2.264]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,5.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.61,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-17-amsterdam",
  name: "Annie Boshof 17",
  description: "De gevel aan de waterzijde is circa 5,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
