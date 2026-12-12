// Leidsegracht 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174667",
  origin: [120729.4,486618.87],
  groundHeight: 43.764,
  groundSamplePoints: [[-3.653,4.729],[-2.186,5.574],[-5.119,3.884],[-4.177,5.639]],
  groundNapM: 0.774,
  parts: [
  {
    vertices: [
      [5.262,-1.844,-0.55],
      [1.4,-5.619,-0.55],
      [-5.911,1.855,-0.55],
      [-0.046,5.235,-0.55],
      [2.407,-4.636,-0.55],
      [-4.772,2.511,-0.55],
      [-1.77,4.241,-0.55],
      [4.197,-2.886,-0.55],
      [-0.046,5.235,10.157],
      [-1.77,4.241,13.551],
      [1.4,-5.619,11.0],
      [2.407,-4.636,13.675],
      [5.262,-1.844,11.116],
      [-5.911,1.855,11.095],
      [4.197,-2.886,13.694],
      [-4.772,2.511,13.511],
    ],
    faces: [
      [5,1,2],
      [7,3,0],
      [6,4,5],
      [1,5,4],
      [3,7,6],
      [4,6,7],
      [6,9,8],
      [8,3,6],
      [10,1,4],
      [4,11,10],
      [3,8,0],
      [12,0,8],
      [10,2,1],
      [2,10,13],
      [12,7,0],
      [7,12,14],
      [5,15,6],
      [9,6,15],
      [11,4,7],
      [7,14,11],
      [2,13,5],
      [15,5,13],
      [8,9,12],
      [14,12,9],
      [9,15,11],
      [11,14,9],
      [11,13,10],
      [13,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.046,5.25],[-5.911,1.869]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.46,0.72],[4.54,6.28,0.58],[7.18,8.91,0.58],[9.81,11.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.9,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-45-amsterdam",
  name: "Leidsegracht 45",
  description: "De gevel aan de waterzijde is circa 6,77 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00090/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
