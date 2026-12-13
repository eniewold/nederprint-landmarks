// Pand 12181383 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181383",
  origin: [122821.39,486224.38],
  groundHeight: 42.991,
  groundSamplePoints: [[-0.978,3.134],[-2.521,2.652],[0.565,3.616],[-1.291,4.136]],
  groundNapM: 0.001,
  parts: [
  {
    vertices: [
      [-2.512,-2.805,-0.55],
      [-3.663,0.881,-0.55],
      [2.507,2.808,-0.55],
      [3.66,-0.879,-0.55],
      [-2.512,-2.805,2.703],
      [3.66,-0.879,2.703],
      [2.507,2.808,3.212],
      [-3.663,0.881,3.211],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.51,2.809],[-3.661,0.882]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.5,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.51,-2.805],[3.662,-0.879]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181383-amsterdam",
  name: "Pand 12181383 (Amsterdam)",
  description: "Pand 12181383 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00082/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
