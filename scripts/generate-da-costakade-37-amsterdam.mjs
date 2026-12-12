// Da Costakade 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155995",
  origin: [119993.1,487262.88],
  groundHeight: 43.801,
  groundSamplePoints: [[-7.274,2.949],[-7.828,1.566],[-6.719,4.332],[-8.248,3.34]],
  groundNapM: 0.811,
  parts: [
  {
    vertices: [
      [4.912,-5.22,-0.55],
      [-7.13,-0.323,-0.55],
      [-4.911,5.209,-0.55],
      [7.127,0.314,-0.55],
      [0.83,-3.56,-0.55],
      [-1.75,-2.511,-0.55],
      [-7.13,-0.323,15.76],
      [-1.75,-2.511,15.894],
      [-0.747,-0.149,18.348],
      [-0.747,-0.149,15.84],
      [-1.75,-2.511,18.343],
      [4.912,-5.22,16.061],
      [7.127,0.314,15.932],
      [-4.911,5.209,15.632],
      [0.83,-3.56,18.338],
      [0.83,-3.56,15.959],
      [1.066,-0.73,15.881],
      [1.066,-0.73,18.345],
      [0.734,-0.78,18.345],
      [0.734,-0.78,15.878],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [3,5,2],
      [5,3,4],
      [6,1,5],
      [5,7,6],
      [8,9,7],
      [7,10,8],
      [3,12,0],
      [11,0,12],
      [13,2,1],
      [1,6,13],
      [2,13,3],
      [12,3,13],
      [16,17,15],
      [14,15,17],
      [15,4,0],
      [0,11,15],
      [7,5,4],
      [15,14,10],
      [15,7,4],
      [7,15,10],
      [9,8,19],
      [18,19,8],
      [19,18,16],
      [17,16,18],
      [6,7,9],
      [12,13,16],
      [15,11,16],
      [9,19,16],
      [6,9,13],
      [12,16,11],
      [9,16,13],
      [10,14,18],
      [18,8,10],
      [17,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.911,5.213],[-7.13,-0.32]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.06,0.65],[10.07,12.03,0.65],[13.04,14.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.63,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-37-amsterdam",
  name: "Da Costakade 37",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00032/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
