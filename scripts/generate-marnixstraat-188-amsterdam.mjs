// Marnixstraat 188 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170807",
  origin: [120165.59,487212.63],
  groundHeight: 44.333,
  groundSamplePoints: [[8.417,3.354],[8.985,2.018],[7.849,4.689],[9.383,3.765]],
  groundNapM: 1.343,
  parts: [
  {
    vertices: [
      [6.04,5.482,-0.55],
      [8.313,0.141,-0.55],
      [-6.079,-5.481,-0.55],
      [-8.328,-0.209,-0.55],
      [-4.109,-4.712,-0.55],
      [-6.816,0.39,-0.55],
      [4.966,5.057,-0.55],
      [7.376,-0.225,-0.55],
      [-4.109,-4.712,17.927],
      [-4.109,-4.712,17.5],
      [7.376,-0.225,17.221],
      [7.376,-0.225,17.667],
      [4.966,5.057,17.299],
      [4.966,5.057,17.624],
      [-6.816,0.39,17.397],
      [-6.816,0.39,17.893],
      [6.04,5.482,14.724],
      [8.313,0.141,14.981],
      [-8.328,-0.209,17.303],
      [-6.079,-5.481,17.377],
    ],
    faces: [
      [5,2,3],
      [0,7,6],
      [7,0,1],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [10,4,7],
      [9,11,8],
      [4,10,9],
      [11,9,10],
      [12,13,11],
      [11,10,12],
      [14,15,13],
      [6,5,12],
      [14,13,12],
      [14,12,5],
      [15,14,9],
      [9,8,15],
      [6,12,16],
      [16,0,6],
      [0,16,1],
      [17,1,16],
      [18,3,2],
      [2,19,18],
      [3,18,5],
      [14,5,18],
      [19,2,4],
      [4,9,19],
      [17,7,1],
      [7,17,10],
      [11,13,8],
      [15,8,13],
      [14,18,19],
      [19,9,14],
      [16,12,17],
      [10,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.311,0.154],[6.038,5.496]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.47,0.72],[4.55,6.55,0.58],[7.45,9.46,0.58],[10.36,12.36,0.58],[13.26,15.27,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.91,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-188-amsterdam",
  name: "Marnixstraat 188",
  description: "De gevel aan de waterzijde is circa 5,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00117/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
