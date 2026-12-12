// Polygoongracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012209996",
  origin: [128737.63,485334.52],
  groundHeight: 43.155,
  groundSamplePoints: [[-0.182,5.708],[5.687,0.539]],
  groundNapM: 0.165,
  parts: [
  {
    vertices: [
      [-7.422,-4.576,-0.55],
      [3.583,7.942,-0.55],
      [7.425,4.553,-0.55],
      [4.985,1.808,-0.55],
      [-3.583,-7.947,-0.55],
      [0.626,-3.156,-0.55],
      [-3.175,0.255,-0.55],
      [7.425,4.553,11.469],
      [3.583,7.942,11.449],
      [4.985,1.808,11.464],
      [-3.175,0.255,11.435],
      [-3.175,0.255,5.579],
      [0.626,-3.156,5.541],
      [0.626,-3.156,11.455],
      [-7.422,-4.576,5.509],
      [-3.583,-7.947,5.472],
    ],
    faces: [
      [0,5,4],
      [5,0,6],
      [3,1,2],
      [5,6,3],
      [1,3,6],
      [1,8,2],
      [7,2,8],
      [2,7,9],
      [9,3,2],
      [13,11,12],
      [11,13,10],
      [14,6,0],
      [6,14,11],
      [11,1,6],
      [11,10,8],
      [1,11,8],
      [3,9,12],
      [12,5,3],
      [13,12,9],
      [15,0,4],
      [0,15,14],
      [5,12,15],
      [15,4,5],
      [8,10,9],
      [9,7,8],
      [13,9,10],
      [11,14,12],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.426,4.556],[3.583,7.946]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.49,0.65],[6.5,8.13,0.65],[9.14,10.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.41,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-16-amsterdam",
  name: "Polygoongracht 16",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000610/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
