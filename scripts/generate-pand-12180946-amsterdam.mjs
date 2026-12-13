// Pand 12180946 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180946",
  origin: [122420.82,486419.46],
  groundHeight: 44.457,
  groundSamplePoints: [[-1.694,5.144],[-0.281,5.557],[-3.107,4.73],[-1.989,6.151]],
  groundNapM: 1.467,
  parts: [
  {
    vertices: [
      [-1.904,-4.607,-0.55],
      [-4.14,3.035,-0.55],
      [1.511,4.69,-0.55],
      [2.261,2.133,-0.55],
      [2.739,2.273,-0.55],
      [4.281,-2.794,-0.55],
      [2.739,2.273,3.833],
      [2.261,2.133,3.831],
      [4.281,-2.794,3.747],
      [-4.14,3.035,3.854],
      [-1.904,-4.607,3.725],
      [1.511,4.69,3.874],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,4],
      [6,4,7],
      [4,6,8],
      [8,5,4],
      [10,1,0],
      [1,10,9],
      [1,9,2],
      [11,2,9],
      [2,11,7],
      [7,3,2],
      [10,0,5],
      [5,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.511,4.675],[-4.141,3.021]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.17,0.625]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.905,-4.621],[4.28,-2.81]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.662]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180946-amsterdam",
  name: "Pand 12180946 (Amsterdam)",
  description: "Pand 12180946 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
