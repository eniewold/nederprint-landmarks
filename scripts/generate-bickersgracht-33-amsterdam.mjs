// Bickersgracht 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167845",
  origin: [121052.28,488667.24],
  groundHeight: 42.973,
  groundSamplePoints: [[-6.295,-0.231],[-6.541,-2.943],[-6.05,2.481],[-7.341,-0.137]],
  groundNapM: -0.017,
  parts: [
  {
    vertices: [
      [-4.461,5.074,-0.55],
      [6.462,4.177,-0.55],
      [5.833,-2.884,-0.55],
      [0.348,-2.395,-0.55],
      [0.007,-6.2,-0.55],
      [-5.44,-5.775,-0.55],
      [6.462,4.177,5.325],
      [-4.461,5.074,5.427],
      [-5.44,-5.775,5.471],
      [0.007,-6.2,5.42],
      [0.348,-2.395,5.405],
      [5.833,-2.884,5.354],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.461,5.072],[-5.441,-5.777]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.42,0.72],[3.61,4.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.39,
    sill: false,
    ledge: 2.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-33-amsterdam",
  name: "Bickersgracht 33",
  description: "De gevel aan de waterzijde is circa 10,89 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000206/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
