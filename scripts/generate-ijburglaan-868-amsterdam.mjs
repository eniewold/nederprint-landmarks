// IJburglaan 868 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094800",
  origin: [128355.56,485239.98],
  groundHeight: 45.539,
  groundSamplePoints: [[-5.193,-5.911],[-6.208,-5.02],[-4.177,-6.803],[-5.885,-6.701]],
  groundNapM: 2.549,
  parts: [
  {
    vertices: [
      [2.276,6.681,-0.55],
      [6.337,3.114,-0.55],
      [-2.271,-6.684,-0.55],
      [-6.332,-3.117,-0.55],
      [-4.555,-1.094,-0.55],
      [-0.404,-4.559,-0.55],
      [2.276,6.681,13.374],
      [-4.555,-1.094,4.073],
      [-4.555,-1.094,11.529],
      [-0.404,-4.559,4.336],
      [-0.404,-4.559,11.606],
      [-6.332,-3.117,4.135],
      [6.337,3.114,13.427],
      [-2.271,-6.684,4.402],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.333,-3.114],[-2.271,-6.68]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.5,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.14,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-868-amsterdam",
  name: "IJburglaan 868",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000471/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
