// Tweede Laurierdwarsstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174714",
  origin: [120386.7,487234.99],
  groundHeight: 43.679,
  groundSamplePoints: [[-1.507,3.782],[-3.495,3.005],[0.481,4.559],[-1.889,4.76]],
  groundNapM: 0.689,
  parts: [
  {
    vertices: [
      [5.025,-0.973,-0.55],
      [-2.983,-4.103,-0.55],
      [-4.99,0.958,-0.55],
      [2.961,4.066,-0.55],
      [4.043,1.425,-0.55],
      [-3.947,-1.672,-0.55],
      [-3.947,-1.672,15.364],
      [-2.983,-4.103,11.684],
      [-4.99,0.958,11.514],
      [4.043,1.425,15.343],
      [2.961,4.066,11.459],
      [5.025,-0.973,11.696],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [7,9,6],
      [9,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.025,-0.96],[2.96,4.079]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.588],[4.42,6.26,0.58],[7.16,9.01,0.58],[9.91,11.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.4,
    sill: true,
    ledge: 3.86,
    top: {"center":2.72,"width":4.37,"peak":15.67,"eave":12.25,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.96,4.079],[-4.991,0.971]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.26,0.509],[4.34,6.12,0.509],[7.02,8.81,0.509],[9.71,11.49,0.509]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-42-amsterdam",
  name: "Tweede Laurierdwarsstraat 42 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01374/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
