// IJburglaan 864 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106521",
  origin: [128347.42,485247.13],
  groundHeight: 45.541,
  groundSamplePoints: [[-5.196,-5.912],[-4.181,-6.804],[-6.212,-5.02],[-5.889,-6.701]],
  groundNapM: 2.551,
  parts: [
  {
    vertices: [
      [2.274,6.684,-0.55],
      [6.336,3.115,-0.55],
      [-2.273,-6.685,-0.55],
      [-6.337,-3.117,-0.55],
      [-0.407,-4.56,-0.55],
      [-4.363,-0.871,-0.55],
      [-0.407,-4.56,11.56],
      [-0.407,-4.56,3.61],
      [6.336,3.115,13.481],
      [-0.474,-4.459,11.565],
      [-0.474,-4.459,3.607],
      [-0.555,-4.552,11.542],
      [-0.555,-4.552,3.613],
      [2.274,6.684,13.452],
      [-4.363,-0.871,3.552],
      [-4.363,-0.871,11.561],
      [-6.337,-3.117,3.689],
      [-2.273,-6.685,3.74],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [10,9,11],
      [11,12,10],
      [0,13,1],
      [8,1,13],
      [14,0,5],
      [14,15,13],
      [0,14,13],
      [14,5,3],
      [3,16,14],
      [16,3,2],
      [2,17,16],
      [4,7,2],
      [17,2,7],
      [15,14,12],
      [12,11,15],
      [7,10,12],
      [14,16,12],
      [17,7,12],
      [17,12,16],
      [8,13,15],
      [9,6,8],
      [15,11,9],
      [9,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.337,-3.114],[-2.274,-6.682]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.65,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-864-amsterdam",
  name: "IJburglaan 864",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000472/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
