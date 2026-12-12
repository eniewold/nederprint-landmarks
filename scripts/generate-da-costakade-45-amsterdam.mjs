// Da Costakade 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161143",
  origin: [119984.15,487240.56],
  groundHeight: 44.092,
  groundSamplePoints: [[-7.267,2.919],[-7.826,1.522],[-6.708,4.316],[-8.242,3.309]],
  groundNapM: 1.102,
  parts: [
  {
    vertices: [
      [4.948,-5.184,-0.55],
      [-7.131,-0.38,-0.55],
      [-4.896,5.209,-0.55],
      [7.146,0.312,-0.55],
      [-7.131,-0.38,15.895],
      [4.948,-5.184,16.21],
      [7.146,0.312,16.175],
      [-4.896,5.209,15.86],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.896,5.212],[-7.132,-0.377]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.0,0.72],[4.19,6.19,0.65],[7.2,9.19,0.65],[10.2,12.2,0.65],[13.21,15.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.84,
    sill: false,
    ledge: 3.52,
    top: {"center":3.01,"width":4.94,"peak":18.23,"eave":15.69,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-45-amsterdam",
  name: "Da Costakade 45",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met halsgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00037/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
