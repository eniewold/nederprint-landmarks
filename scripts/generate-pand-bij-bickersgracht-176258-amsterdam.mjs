// Pand bij Bickersgracht (176258) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176258",
  origin: [121058.53,488773.37],
  groundHeight: 42.952,
  groundSamplePoints: [[-4.043,0.346],[-3.957,1.352],[-4.128,-0.661],[-5.089,0.435]],
  groundNapM: -0.038,
  parts: [
  {
    vertices: [
      [2.481,-0.389,-0.55],
      [2.686,-0.431,-0.55],
      [2.533,-2.243,-0.55],
      [-2.868,-1.779,-0.55],
      [-2.527,2.247,-0.55],
      [2.874,1.777,-0.55],
      [2.715,-0.095,-0.55],
      [2.421,-0.07,-0.55],
      [-2.686,0.362,-0.55],
      [2.715,-0.095,5.357],
      [2.874,1.777,3.88],
      [2.481,-0.389,5.107],
      [2.421,-0.07,5.357],
      [-2.868,-1.779,3.644],
      [2.533,-2.243,3.64],
      [-2.527,2.247,3.867],
      [-2.686,0.362,5.355],
      [2.686,-0.431,5.088],
    ],
    faces: [
      [0,1,2],
      [0,8,7],
      [7,4,5],
      [5,6,7],
      [3,0,2],
      [4,7,8],
      [8,0,3],
      [5,10,6],
      [9,6,10],
      [7,12,11],
      [11,0,7],
      [14,3,2],
      [3,14,13],
      [4,15,5],
      [10,5,15],
      [15,4,8],
      [8,16,15],
      [13,8,3],
      [8,13,16],
      [6,12,7],
      [12,6,9],
      [1,17,14],
      [14,2,1],
      [0,11,17],
      [17,1,0],
      [15,16,12],
      [9,10,12],
      [15,12,10],
      [13,14,11],
      [12,16,11],
      [17,11,14],
      [13,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.527,2.245],[-2.868,-1.781]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.6,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.24,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-bickersgracht-176258-amsterdam",
  name: "Pand bij Bickersgracht (176258)",
  description: "De gevel aan de waterzijde is circa 4,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000195/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
