// Witte Klok 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143347",
  origin: [115176.45,485992.83],
  groundHeight: 42.21,
  groundSamplePoints: [[1.459,-4.475],[-0.079,-4.97],[2.998,-3.981],[1.78,-5.475]],
  groundNapM: -0.78,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.122,-2.194,-0.55],
      [-2.032,-4.173,-0.55],
      [-4.111,2.211,-0.55],
      [2.022,4.182,-0.55],
      [3.071,0.996,-0.55],
      [-3.07,-0.986,-0.55],
      [3.071,0.996,5.172],
      [2.022,4.182,2.891],
      [-4.111,2.211,2.881],
      [-3.07,-0.986,5.168],
      [-2.032,-4.173,2.911],
      [4.122,-2.194,2.91],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,3],
      [7,3,8],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.031,-4.179],[4.123,-2.201]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-19-amsterdam",
  name: "Witte Klok 19",
  description: "De gevel aan de waterzijde is circa 6,46 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
