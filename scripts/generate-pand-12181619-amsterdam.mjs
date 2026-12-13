// Pand 12181619 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181619",
  origin: [122522.89,487787.03],
  groundHeight: 43.594,
  groundSamplePoints: [[0.451,-3.631],[-1.321,-3.848],[0.579,-4.673],[2.352,-4.456]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [3.269,2.724,-0.55],
      [3.832,-1.862,-0.55],
      [-3.258,-2.732,-0.55],
      [-3.74,1.094,-0.55],
      [-3.821,1.854,-0.55],
      [-3.74,1.094,10.363],
      [-3.258,-2.732,10.358],
      [3.832,-1.862,10.352],
      [3.269,2.724,10.358],
      [-3.821,1.854,10.364],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [7,2,1],
      [2,7,6],
      [6,3,2],
      [3,6,5],
      [4,9,8],
      [8,0,4],
      [5,4,3],
      [4,5,9],
      [0,8,7],
      [7,1,0],
      [5,6,7],
      [8,9,5],
      [5,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.258,-2.726],[3.832,-1.856]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.73,0.55],[4.81,6.79,0.55],[7.69,9.67,0.55]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.27,2.729],[-3.82,1.86]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.73,0.55],[4.81,6.79,0.55],[7.69,9.68,0.55]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.82,1.86],[-3.258,-2.726]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.73,0.72],[4.81,6.79,0.58],[7.69,9.68,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.832,-1.856],[3.27,2.729]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.73,0.72],[4.81,6.79,0.58],[7.69,9.67,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181619-amsterdam",
  name: "Pand 12181619 (Amsterdam)",
  description: "Pand 12181619 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_09-10-34_00479/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
