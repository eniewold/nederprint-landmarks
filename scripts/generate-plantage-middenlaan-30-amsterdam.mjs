// Plantage Middenlaan 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180952",
  origin: [122627.58,486584.13],
  groundHeight: 43.689,
  groundSamplePoints: [[2.912,5.019],[1.556,5.825],[4.268,4.213],[3.448,5.922]],
  groundNapM: 0.699,
  parts: [
  {
    vertices: [
      [-0.492,5.468,-0.55],
      [5.008,2.377,-0.55],
      [0.474,-5.496,-0.55],
      [-4.995,-2.347,-0.55],
      [5.008,2.377,18.129],
      [-0.492,5.468,18.104],
      [0.474,-5.496,17.987],
      [-4.995,-2.347,17.963],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.935,2.247],[-0.49,5.47]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.01,0.654],[5.09,7.5,0.58],[8.4,10.81,0.58],[11.71,14.12,0.58],[15.02,17.42,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.06,
    sill: true,
    ledge: 4.53,
  },
  {
    line: [[-4.992,-2.346],[0.477,-5.495]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.98,0.654],[5.06,7.44,0.58],[8.34,10.73,0.58],[11.63,14.01,0.58],[14.91,17.3,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-30-amsterdam",
  name: "Plantage Middenlaan 30 (Amsterdam)",
  description: "Plantage Middenlaan 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01231/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
