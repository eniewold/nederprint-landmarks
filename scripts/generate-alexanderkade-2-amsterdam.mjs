// Alexanderkade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180596",
  origin: [123105.96,486233.8],
  groundHeight: 44.095,
  groundSamplePoints: [[6.269,-4.505],[5.38,-5.722],[7.158,-3.287],[7.117,-5.124]],
  groundNapM: 1.105,
  parts: [
  {
    vertices: [
      [5.341,-3.169,-0.55],
      [3.546,-5.891,-0.55],
      [3.397,-6.143,-0.55],
      [-7.009,1.307,-0.55],
      [-3.274,6.048,-0.55],
      [6.952,-1.275,-0.55],
      [5.509,-3.29,-0.55],
      [5.853,-0.487,-0.55],
      [2.304,-5.36,-0.55],
      [2.304,-5.36,19.58],
      [3.397,-6.143,17.248],
      [-7.009,1.307,18.659],
      [-3.274,6.048,18.64],
      [3.546,-5.891,17.297],
      [5.341,-3.169,17.54],
      [5.509,-3.29,17.18],
      [6.952,-1.275,17.199],
      [5.853,-0.487,19.543],
    ],
    faces: [
      [0,7,5],
      [5,6,0],
      [1,2,8],
      [8,3,4],
      [8,7,0],
      [0,1,8],
      [7,8,4],
      [10,8,2],
      [8,10,9],
      [11,3,8],
      [8,9,11],
      [12,4,3],
      [3,11,12],
      [0,14,13],
      [13,1,0],
      [15,0,6],
      [0,15,14],
      [1,13,10],
      [10,2,1],
      [5,16,15],
      [15,6,5],
      [4,12,7],
      [17,7,12],
      [7,17,16],
      [16,5,7],
      [11,9,12],
      [17,12,9],
      [14,15,16],
      [9,10,13],
      [16,17,14],
      [9,13,14],
      [9,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.401,-6.143],[6.956,-1.274]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.01,0.72],[5.09,7.51,0.58],[8.41,10.82,0.58],[11.72,14.13,0.58],[15.03,17.44,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 18.08,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-2-amsterdam",
  name: "Alexanderkade 2",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002050/pano_0000_000317/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
