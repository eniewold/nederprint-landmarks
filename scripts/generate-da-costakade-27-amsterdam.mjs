// Da Costakade 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165211",
  origin: [120004.22,487290.67],
  groundHeight: 43.745,
  groundSamplePoints: [[-7.273,2.948],[-7.846,1.509],[-6.701,4.386],[-8.249,3.336]],
  groundNapM: 0.755,
  parts: [
  {
    vertices: [
      [4.866,-5.324,-0.55],
      [-7.164,-0.432,-0.55],
      [-4.873,5.323,-0.55],
      [7.167,0.427,-0.55],
      [-4.542,-1.498,-0.55],
      [-2.133,4.209,-0.55],
      [-2.133,4.209,15.706],
      [-4.873,5.323,15.755],
      [7.167,0.427,16.024],
      [-2.133,4.209,16.381],
      [-7.164,-0.432,15.734],
      [-4.542,-1.498,15.687],
      [4.866,-5.324,15.94],
      [-4.542,-1.498,16.301],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,2,1],
      [2,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [13,6,11],
      [6,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.874,5.326],[-7.164,-0.429]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.13,0.65],[7.14,9.1,0.65],[10.11,12.08,0.65],[13.09,15.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.69,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-27-amsterdam",
  name: "Da Costakade 27",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
