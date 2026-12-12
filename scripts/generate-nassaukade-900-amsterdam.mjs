// Nassaukade 900 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243757",
  origin: [120230.49,486838.93],
  groundHeight: 44.959,
  groundSamplePoints: [[1.798,3.49],[-0.364,-3.905]],
  groundNapM: 1.969,
  parts: [
  {
    vertices: [
      [-1.833,-2.072,-0.55],
      [-1.789,-1.907,-0.55],
      [-2.092,-1.813,-0.55],
      [-0.738,2.824,-0.55],
      [2.139,1.98,-0.55],
      [0.737,-2.823,-0.55],
      [0.737,-2.823,3.556],
      [2.139,1.98,3.462],
      [-0.738,2.824,3.449],
      [-2.092,-1.813,3.539],
      [-1.789,-1.907,3.54],
      [-1.833,-2.072,3.544],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.735,-2.82],[2.138,1.984]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-900-amsterdam",
  name: "Nassaukade 900",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000058/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
