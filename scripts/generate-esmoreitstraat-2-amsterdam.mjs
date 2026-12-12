// Esmoreitstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080714",
  origin: [118572.72,487791.73],
  groundHeight: 43.874,
  groundSamplePoints: [[1.281,-4.574],[3.838,-3.744],[-1.277,-5.405],[1.605,-5.573]],
  groundNapM: 0.884,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.979,-1.619,-0.55],
      [-4.252,-4.94,-0.55],
      [-6.198,1.126,-0.55],
      [0.104,3.17,-0.55],
      [-0.201,4.113,-0.55],
      [3.729,5.389,-0.55],
      [-4.252,-4.94,14.25],
      [5.979,-1.619,14.378],
      [-0.201,4.113,14.389],
      [0.104,3.17,14.381],
      [3.729,5.389,14.438],
      [-6.198,1.126,14.302],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,7],
      [7,0,5],
      [2,11,3],
      [9,3,11],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.251,-4.951],[5.979,-1.63]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.38,0.72],[4.57,6.9,0.65],[7.91,10.25,0.65],[11.26,13.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.24,
    sill: false,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "esmoreitstraat-2-amsterdam",
  name: "Esmoreitstraat 2",
  description: "De gevel aan de waterzijde is circa 10,76 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000275/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
