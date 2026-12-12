// IJburglaan 844 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012131989",
  origin: [128303.9,485287.14],
  groundHeight: 44.391,
  groundSamplePoints: [[-4.253,-5.443],[-5.711,-4.147],[-2.795,-6.738],[-4.951,-6.228]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [-0.138,7.026,-0.55],
      [6.677,1.039,-0.55],
      [2.276,-3.97,-0.55],
      [-0.441,-7.028,-0.55],
      [-6.271,-1.847,-0.55],
      [-3.668,1.125,-0.55],
      [-4.597,1.951,-0.55],
      [-4.131,1.537,-0.55],
      [2.226,-4.027,-0.55],
      [-0.138,7.026,10.381],
      [-4.597,1.951,10.309],
      [-3.668,1.125,4.623],
      [-6.271,-1.847,4.489],
      [-0.441,-7.028,4.574],
      [-4.131,1.537,4.616],
      [-4.131,1.537,10.305],
      [-4.074,1.671,4.62],
      [-4.074,1.671,10.307],
      [2.226,-4.027,4.709],
      [2.226,-4.027,10.26],
      [2.276,-3.97,10.261],
      [6.677,1.039,10.332],
    ],
    faces: [
      [7,6,0],
      [5,1,2],
      [5,8,3],
      [3,4,5],
      [5,7,0],
      [5,2,8],
      [1,5,0],
      [10,0,6],
      [0,10,9],
      [12,5,4],
      [5,12,11],
      [12,4,3],
      [3,13,12],
      [14,6,7],
      [14,15,10],
      [6,14,10],
      [16,17,15],
      [15,14,16],
      [14,7,5],
      [5,11,14],
      [8,18,13],
      [13,3,8],
      [2,20,18],
      [18,8,2],
      [19,18,20],
      [17,16,18],
      [18,19,17],
      [0,9,21],
      [21,1,0],
      [1,21,20],
      [20,2,1],
      [12,13,11],
      [16,14,11],
      [18,11,13],
      [18,16,11],
      [17,19,20],
      [10,15,17],
      [21,9,17],
      [17,20,21],
      [10,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.272,-1.843],[-0.441,-7.024]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.84,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.48,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-844-amsterdam",
  name: "IJburglaan 844",
  description: "De gevel aan de waterzijde is circa 7,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
