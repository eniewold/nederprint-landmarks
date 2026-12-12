// Pand bij Boerenwetering (165645) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165645",
  origin: [120931.82,485825.49],
  groundHeight: 43.605,
  groundSamplePoints: [[-3.534,-0.369],[-3.214,-3.489],[-3.854,2.751],[-4.579,-0.476]],
  groundNapM: 0.615,
  parts: [
  {
    vertices: [
      [1.488,6.562,-0.55],
      [2.869,-6.068,-0.55],
      [-1.552,-6.488,-0.55],
      [-2.832,5.992,-0.55],
      [-0.51,6.299,-0.55],
      [0.773,-6.268,-0.55],
      [0.773,-6.268,6.957],
      [2.869,-6.068,3.422],
      [-1.552,-6.488,2.958],
      [-2.832,5.992,3.012],
      [1.488,6.562,3.636],
      [-0.51,6.299,7.02],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [8,3,2],
      [3,8,9],
      [0,10,7],
      [7,1,0],
      [4,11,10],
      [10,0,4],
      [3,9,4],
      [11,4,9],
      [7,10,11],
      [11,6,7],
      [6,11,9],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.831,6.009],[-1.551,-6.471]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.2,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.84,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.489,6.579],[-2.831,6.009]],
    margin: 0.35,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.81,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-165645-amsterdam",
  name: "Pand bij Boerenwetering (165645)",
  description: "De gevel aan de waterzijde is circa 12,55 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000640/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
