// Geldersekade 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182306",
  origin: [121862.73,487432.23],
  groundHeight: 44.496,
  groundSamplePoints: [[7.519,-3.065],[7.879,-1.894],[7.159,-4.236],[8.523,-3.373]],
  groundNapM: 1.506,
  parts: [
  {
    vertices: [
      [-7.12,0.562,-0.55],
      [-5.588,4.908,-0.55],
      [6.948,-0.324,-0.55],
      [5.509,-5.007,-0.55],
      [-5.51,-0.147,-0.55],
      [-4.259,4.353,-0.55],
      [-0.998,2.992,-0.55],
      [-3.741,-0.928,-0.55],
      [-7.12,0.562,3.997],
      [-5.51,-0.147,4.184],
      [-4.259,4.353,9.879],
      [-4.259,4.353,4.051],
      [-5.51,-0.147,9.886],
      [-5.588,4.908,3.898],
      [5.509,-5.007,12.41],
      [6.948,-0.324,12.398],
      [-3.741,-0.928,12.418],
      [-3.741,-0.928,9.864],
      [-0.998,2.992,9.84],
      [-0.998,2.992,12.405],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [5,7,4],
      [0,5,4],
      [7,6,3],
      [6,7,5],
      [8,0,4],
      [4,9,8],
      [10,11,9],
      [9,12,10],
      [13,1,0],
      [0,8,13],
      [2,15,3],
      [14,3,15],
      [17,7,3],
      [17,14,16],
      [14,17,3],
      [9,4,7],
      [9,17,12],
      [17,9,7],
      [1,13,5],
      [11,5,13],
      [11,10,18],
      [6,5,11],
      [11,18,6],
      [18,19,15],
      [2,6,18],
      [18,15,2],
      [19,18,17],
      [17,16,19],
      [8,9,11],
      [11,13,8],
      [10,12,17],
      [17,18,10],
      [14,15,19],
      [19,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.509,-5.01],[6.948,-0.327]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.25,0.58],[7.15,8.98,0.58],[9.88,11.72,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.36,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-100-amsterdam",
  name: "Geldersekade 100",
  description: "De gevel aan de waterzijde is circa 4,9 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
