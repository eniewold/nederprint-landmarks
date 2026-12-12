// John Fernhouthof 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246402",
  origin: [128449.78,485657.93],
  groundHeight: 43.857,
  groundSamplePoints: [[-4.253,-4.848],[-3.126,-5.838],[-5.38,-3.858],[-4.946,-5.637]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [-1.107,-5.818,-0.55],
      [-5.616,-1.857,-0.55],
      [1.11,5.802,-0.55],
      [5.62,1.843,-0.55],
      [-5.616,-1.857,9.748],
      [-1.107,-5.818,9.76],
      [5.62,1.843,9.616],
      [1.11,5.802,9.604],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.616,-1.854],[-1.108,-5.814]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.3,0.72],[4.49,6.41,0.65],[7.42,9.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.71,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-30-amsterdam",
  name: "John Fernhouthof 30",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
