// Pand 12181089 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181089",
  origin: [122480.73,486115.1],
  groundHeight: 43.244,
  groundSamplePoints: [[-1.422,4.296],[0.232,4.838],[-3.076,3.754],[-1.749,5.294]],
  groundNapM: 0.254,
  parts: [
  {
    vertices: [
      [-4.314,1.932,-0.55],
      [2.278,4.174,-0.55],
      [4.315,-1.951,-0.55],
      [-2.291,-4.146,-0.55],
      [2.278,4.174,3.086],
      [-4.314,1.932,3.11],
      [4.315,-1.951,3.102],
      [-2.291,-4.146,3.126],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.306,4.097],[-4.31,1.929]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.691]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.287,-4.15],[4.318,-1.954]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.691]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.318,-1.954],[2.306,4.097]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.658]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181089-amsterdam",
  name: "Pand 12181089 (Amsterdam)",
  description: "Pand 12181089 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02668/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
