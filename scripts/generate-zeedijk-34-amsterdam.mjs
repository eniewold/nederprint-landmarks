// Zeedijk 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182540",
  origin: [121889.92,487607.11],
  groundHeight: 44.807,
  groundSamplePoints: [[-4.915,-0.557],[-4.989,0.211],[-4.841,-1.324],[-5.96,-0.658]],
  groundNapM: 1.817,
  parts: [
  {
    vertices: [
      [3.458,-1.458,-0.55],
      [-3.423,-1.958,-0.55],
      [-3.721,1.111,-0.55],
      [3.258,2.242,-0.55],
      [-3.597,-0.169,-0.55],
      [3.35,0.559,-0.55],
      [3.35,0.559,12.478],
      [3.258,2.242,9.837],
      [-3.721,1.111,10.412],
      [-3.597,-0.169,12.431],
      [-3.423,-1.958,9.474],
      [3.458,-1.458,9.158],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [3,7,5],
      [6,5,7],
      [8,2,4],
      [4,9,8],
      [11,1,0],
      [1,11,10],
      [10,4,1],
      [4,10,9],
      [5,6,11],
      [11,0,5],
      [2,8,7],
      [7,3,2],
      [10,6,9],
      [6,10,11],
      [9,6,7],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.459,-1.461],[3.259,2.239]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.83,0.72],[4.91,6.96,0.58],[7.86,9.91,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.55,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-34-amsterdam",
  name: "Zeedijk 34 (Amsterdam)",
  description: "Zeedijk 34 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
