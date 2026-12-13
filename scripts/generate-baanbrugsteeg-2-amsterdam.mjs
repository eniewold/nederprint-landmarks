// Baanbrugsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171353",
  origin: [120804.39,488554.96],
  groundHeight: 44.496,
  groundSamplePoints: [[3.102,-2.888],[5.065,-0.774],[1.139,-5.002],[3.872,-3.603]],
  groundNapM: 1.506,
  parts: [
  {
    vertices: [
      [-6.065,-2.244,-0.55],
      [1.849,6.214,-0.55],
      [6.039,2.262,-0.55],
      [-1.811,-6.195,-0.55],
      [-3.802,-4.347,-0.55],
      [4.086,4.106,-0.55],
      [-6.065,-2.244,10.838],
      [-3.802,-4.347,15.366],
      [-1.811,-6.195,10.983],
      [1.849,6.214,10.822],
      [4.086,4.106,15.323],
      [6.039,2.262,10.986],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [9,1,0],
      [0,6,9],
      [1,9,5],
      [10,5,9],
      [2,11,8],
      [8,3,2],
      [5,10,11],
      [11,2,5],
      [10,9,6],
      [6,7,10],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.813,-6.198],[6.039,2.259]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.29,0.559],[5.37,7.81,0.559],[8.71,11.16,0.559]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.8,
    sill: true,
    ledge: 4.81,
  },
  {
    line: [[6.039,2.259],[1.849,6.21]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.29,0.615],[5.37,7.81,0.58],[8.71,11.15,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.067,-2.248],[-1.813,-6.198]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.28,0.618],[5.36,7.8,0.58],[8.7,11.14,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "baanbrugsteeg-2-amsterdam",
  name: "Baanbrugsteeg 2 (Amsterdam)",
  description: "Baanbrugsteeg 2 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
