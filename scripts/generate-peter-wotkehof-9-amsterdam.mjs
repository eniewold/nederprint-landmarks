// Peter Wotkehof 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239011",
  origin: [128256.38,485711.99],
  groundHeight: 43.216,
  groundSamplePoints: [[-4.376,-1.096],[0.669,4.453]],
  groundNapM: 0.226,
  parts: [
  {
    vertices: [
      [5.318,-1.598,-0.55],
      [2.091,-5.151,-0.55],
      [-5.32,1.582,-0.55],
      [-2.09,5.133,-0.55],
      [3.64,-0.074,-0.55],
      [0.558,-3.759,-0.55],
      [0.558,-3.759,10.308],
      [0.558,-3.759,7.556],
      [3.64,-0.074,7.65],
      [3.64,-0.074,10.243],
      [5.318,-1.598,7.72],
      [-5.32,1.582,10.416],
      [-2.09,5.133,10.349],
      [2.091,-5.151,7.62],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [8,9,6],
      [6,7,8],
      [4,8,0],
      [10,0,8],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [12,3,2],
      [2,11,12],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [7,5,1],
      [1,13,7],
      [0,10,13],
      [13,1,0],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.091,5.137],[-5.321,1.587]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,2.12,0.72],[3.87,5.22,0.65],[6.23,7.59,0.65],[8.6,9.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.32,
    sill: false,
    ledge: 2.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-9-amsterdam",
  name: "Peter Wotkehof 9",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
