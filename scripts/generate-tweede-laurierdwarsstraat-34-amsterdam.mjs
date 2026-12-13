// Tweede Laurierdwarsstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174715",
  origin: [120375.62,487216.46],
  groundHeight: 43.751,
  groundSamplePoints: [[-2.094,5.799],[-4.302,5.015],[0.115,6.583],[-2.445,6.789]],
  groundNapM: 0.761,
  parts: [
  {
    vertices: [
      [-6.059,2.945,-0.55],
      [2.775,6.082,-0.55],
      [6.041,-2.794,-0.55],
      [-2.641,-6.253,-0.55],
      [4.632,1.035,-0.55],
      [-4.248,-1.927,-0.55],
      [2.775,6.082,11.169],
      [-6.059,2.945,11.178],
      [-4.248,-1.927,8.458],
      [-4.248,-1.927,11.186],
      [-2.641,-6.253,8.539],
      [4.632,1.035,8.445],
      [4.632,1.035,11.177],
      [6.041,-2.794,8.517],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [12,8,11],
      [8,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [13,3,2],
      [3,13,10],
      [4,11,2],
      [13,2,11],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.775,6.095],[-6.059,2.959]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.6,0.668],[3.79,5.35,0.65],[6.36,7.92,0.65],[8.93,10.49,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.13,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[-2.641,-6.241],[6.04,-2.781]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.667],[3.8,5.31,0.65],[6.32,7.84,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-34-amsterdam",
  name: "Tweede Laurierdwarsstraat 34 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
