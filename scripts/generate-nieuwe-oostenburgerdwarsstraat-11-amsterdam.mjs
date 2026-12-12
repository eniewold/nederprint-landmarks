// Nieuwe Oostenburgerdwarsstraat 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170590",
  origin: [123485.53,487056.49],
  groundHeight: 43.706,
  groundSamplePoints: [[5.054,4.988],[2.848,7.233],[7.261,2.742],[5.803,5.724]],
  groundNapM: 0.716,
  parts: [
  {
    vertices: [
      [-8.522,0.48,-0.55],
      [-0.321,8.542,-0.55],
      [8.505,-0.438,-0.55],
      [3.14,-5.77,-0.55],
      [0.301,-8.501,-0.55],
      [4.445,-4.473,-0.55],
      [-4.354,4.578,-0.55],
      [4.445,-4.473,18.649],
      [8.505,-0.438,14.146],
      [-8.522,0.48,14.054],
      [0.301,-8.501,14.091],
      [3.14,-5.77,17.198],
      [-0.321,8.542,14.214],
      [-4.354,4.578,18.664],
    ],
    faces: [
      [0,3,4],
      [3,0,6],
      [6,1,2],
      [3,6,5],
      [5,6,2],
      [8,5,2],
      [5,8,7],
      [9,0,4],
      [4,10,9],
      [10,4,3],
      [3,11,10],
      [6,13,12],
      [12,1,6],
      [1,12,8],
      [8,2,1],
      [0,9,6],
      [13,6,9],
      [11,3,5],
      [5,7,11],
      [13,7,8],
      [8,12,13],
      [9,10,11],
      [7,13,11],
      [9,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.504,-0.449],[-0.321,8.532]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,4.01,0.72],[5.09,7.43,0.58],[8.33,10.67,0.58],[11.57,13.9,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.54,
    sill: false,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-oostenburgerdwarsstraat-11-amsterdam",
  name: "Nieuwe Oostenburgerdwarsstraat 11",
  description: "De gevel aan de waterzijde is circa 12,59 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000841/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
