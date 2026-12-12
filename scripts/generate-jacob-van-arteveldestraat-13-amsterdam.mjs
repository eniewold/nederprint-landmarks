// Jacob van Arteveldestraat 1–3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251226",
  origin: [117803.94,487713.53],
  groundHeight: 43.763,
  groundSamplePoints: [[-2.188,-8.248],[-4.637,-7.595],[0.26,-8.902],[-2.459,-9.263]],
  groundNapM: 0.773,
  parts: [
  {
    vertices: [
      [3.057,-8.241,-0.55],
      [-6.737,-5.628,-0.55],
      [-3.064,8.239,-0.55],
      [6.735,5.653,-0.55],
      [-6.737,-5.628,15.129],
      [3.057,-8.241,15.116],
      [6.735,5.653,15.198],
      [-3.064,8.239,15.211],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.737,-5.637],[3.057,-8.251]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.88,0.65],[6.89,8.74,0.65],[9.75,11.59,0.65],[12.6,14.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.08,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-arteveldestraat-13-amsterdam",
  name: "Jacob van Arteveldestraat 1–3",
  description: "De gevel aan de waterzijde is circa 10,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/29/TMX7316010203-002067/pano_0000_000348/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
