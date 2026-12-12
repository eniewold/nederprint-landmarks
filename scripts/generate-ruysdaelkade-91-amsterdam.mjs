// Ruysdaelkade 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143481",
  origin: [120933.56,485427.67],
  groundHeight: 43.465,
  groundSamplePoints: [[-6.925,0.394],[-6.872,-0.809],[-6.977,1.598],[-7.974,0.348]],
  groundNapM: 0.475,
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.682,2.845,-0.55],
      [6.832,1.549,-0.55],
      [6.492,-0.992,-0.55],
      [4.147,-0.661,-0.55],
      [3.772,-3.071,-0.55],
      [-5.472,-1.97,-0.55],
      [4.062,-1.202,-0.55],
      [-5.529,-0.649,-0.55],
      [4.03,1.84,-0.55],
      [4.649,-0.732,-0.55],
      [4.03,1.84,17.917],
      [-5.682,2.845,17.456],
      [6.832,1.549,13.283],
      [4.062,-1.202,16.15],
      [4.147,-0.661,16.473],
      [-5.529,-0.649,15.439],
      [-5.472,-1.97,13.47],
      [3.772,-3.071,13.304],
      [4.649,-0.732,16.486],
      [6.492,-0.992,13.43],
    ],
    faces: [
      [6,4,5],
      [7,0,8],
      [9,1,2],
      [8,9,3],
      [7,6,5],
      [3,7,8],
      [9,8,1],
      [6,7,3],
      [0,11,8],
      [10,8,11],
      [8,10,12],
      [12,1,8],
      [3,14,13],
      [13,6,3],
      [16,7,5],
      [7,16,15],
      [17,5,4],
      [5,17,16],
      [19,9,2],
      [9,19,18],
      [1,12,2],
      [19,2,12],
      [15,0,7],
      [0,15,11],
      [14,3,9],
      [9,18,14],
      [6,13,17],
      [17,4,6],
      [10,18,12],
      [19,12,18],
      [15,13,14],
      [10,11,15],
      [14,18,10],
      [10,15,14],
      [17,13,15],
      [15,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.681,2.86],[-5.471,-1.954]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.43,0.72],[5.51,7.97,0.58],[8.55,11.01,0.58],[11.67,14.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.04,
    sill: true,
    ledge: 4.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-91-amsterdam",
  name: "Ruysdaelkade 91",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03587/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
