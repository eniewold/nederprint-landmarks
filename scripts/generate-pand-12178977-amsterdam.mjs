// Pand 12178977 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178977",
  origin: [121726.53,486412.44],
  groundHeight: 43.607,
  groundSamplePoints: [[-0.868,2.946],[1.079,3.511],[-2.815,2.381],[-1.161,3.954]],
  groundNapM: 0.617,
  parts: [
  {
    vertices: [
      [4.397,-0.505,-0.55],
      [-3.353,-2.823,-0.55],
      [-4.384,0.507,-0.55],
      [3.404,2.768,-0.55],
      [-3.353,-2.823,2.977],
      [4.397,-0.505,2.854],
      [3.404,2.768,2.984],
      [-4.384,0.507,3.109],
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
    line: [[3.402,2.78],[-4.385,0.519]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.32,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.354,-2.812],[4.396,-0.493]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.22,0.609]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178977-amsterdam",
  name: "Pand 12178977 (Amsterdam)",
  description: "Pand 12178977 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
