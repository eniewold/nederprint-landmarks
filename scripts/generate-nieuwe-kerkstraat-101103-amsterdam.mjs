// Nieuwe Kerkstraat 101–103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183006",
  origin: [122282.12,486402.45],
  groundHeight: 44.7,
  groundSamplePoints: [[-2.224,7.03],[-5.686,6.03],[1.238,8.031],[-2.515,8.039]],
  groundNapM: 1.71,
  parts: [
  {
    vertices: [
      [-5.596,-7.2,-0.55],
      [-8.772,3.748,-0.55],
      [5.077,7.75,-0.55],
      [8.577,-4.36,-0.55],
      [1.32,-6.44,-0.55],
      [0.95,-5.21,-0.55],
      [0.004,-5.468,-0.55],
      [-0.05,-5.596,-0.55],
      [-8.772,3.748,15.152],
      [-5.596,-7.2,15.144],
      [-0.05,-5.596,15.124],
      [0.004,-5.468,15.124],
      [0.95,-5.21,15.121],
      [5.077,7.75,15.103],
      [1.32,-6.44,15.12],
      [8.577,-4.36,15.095],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [6,7,0],
      [3,5,2],
      [1,6,0],
      [1,5,6],
      [9,1,0],
      [1,9,8],
      [10,0,7],
      [0,10,9],
      [6,11,10],
      [10,7,6],
      [12,6,5],
      [6,12,11],
      [1,8,13],
      [13,2,1],
      [14,5,4],
      [5,14,12],
      [15,4,3],
      [4,15,14],
      [2,13,15],
      [15,3,2],
      [12,14,15],
      [9,10,11],
      [13,8,12],
      [12,15,13],
      [9,11,8],
      [11,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.598,-7.214],[0.948,-5.224]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.685],[4.04,5.89,0.65],[6.9,8.74,0.65],[9.75,11.59,0.65],[12.6,14.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.09,
    sill: false,
    ledge: 3.37,
  },
  {
    line: [[-8.773,3.732],[-5.598,-7.214]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.86,0.642],[4.05,5.89,0.642],[6.9,8.75,0.642],[9.76,11.61,0.642],[12.62,14.46,0.642]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.075,7.735],[-8.773,3.732]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.85,0.653],[4.04,5.88,0.65],[6.89,8.73,0.65],[9.74,11.58,0.65],[12.59,14.43,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-101103-amsterdam",
  name: "Nieuwe Kerkstraat 101–103 (Amsterdam)",
  description: "Nieuwe Kerkstraat 101–103 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
