// Pand bij Hoekenesgracht (205039) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012205039",
  origin: [115034.41,485560.8],
  groundHeight: 41.894,
  groundSamplePoints: [[-6.015,-1.922],[-6.526,-0.299],[-5.503,-3.545],[-7.016,-2.237]],
  groundNapM: -1.096,
  parts: [
  {
    vertices: [
      [-5.749,1.717,-0.55],
      [3.73,4.706,-0.55],
      [5.769,-1.683,-0.55],
      [4.377,-2.118,-0.55],
      [-3.703,-4.775,-0.55],
      [5.769,-1.683,2.873],
      [3.73,4.706,2.857],
      [4.377,-2.118,2.876],
      [-5.749,1.717,2.877],
      [-3.703,-4.775,2.894],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [1,6,2],
      [5,2,6],
      [5,3,2],
      [3,5,7],
      [8,0,4],
      [4,9,8],
      [7,4,3],
      [4,7,9],
      [0,8,6],
      [6,1,0],
      [7,5,6],
      [8,9,7],
      [7,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.75,1.73],[-3.704,-4.762]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.2,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-205039-amsterdam",
  name: "Pand bij Hoekenesgracht (205039)",
  description: "De gevel aan de waterzijde is circa 6,81 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000328/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
