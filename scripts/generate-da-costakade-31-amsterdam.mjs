// Da Costakade 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157171",
  origin: [119999.76,487279.52],
  groundHeight: 43.754,
  groundSamplePoints: [[-7.26,2.946],[-6.682,4.389],[-7.839,1.503],[-8.235,3.337]],
  groundNapM: 0.764,
  parts: [
  {
    vertices: [
      [4.861,-5.337,-0.55],
      [-7.165,-0.446,-0.55],
      [-4.85,5.327,-0.55],
      [7.171,0.439,-0.55],
      [-7.165,-0.446,15.654],
      [4.861,-5.337,15.96],
      [7.171,0.439,16.082],
      [-4.85,5.327,15.777],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-4.85,5.33],[-7.165,-0.443]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.11,0.65],[7.12,9.08,0.65],[10.09,12.04,0.65],[13.05,15.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.65,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-31-amsterdam",
  name: "Da Costakade 31",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
