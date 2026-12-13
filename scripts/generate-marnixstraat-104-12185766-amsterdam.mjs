// Marnixstraat 104 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185766",
  origin: [120391.51,487985.83],
  groundHeight: 44.615,
  groundSamplePoints: [[4.527,-1.597],[4.031,-2.855],[5.023,-0.339],[5.504,-1.982]],
  groundNapM: 1.625,
  parts: [
  {
    vertices: [
      [-5.231,-1.355,-0.55],
      [-4.731,-0.068,-0.55],
      [-3.51,-0.449,-0.55],
      [-1.822,3.676,-0.55],
      [4.262,1.415,-0.55],
      [2.279,-3.616,-0.55],
      [-3.829,-1.291,-0.55],
      [-4.001,-1.746,-0.55],
      [-3.829,-1.291,2.97],
      [2.279,-3.616,3.525],
      [-4.001,-1.746,2.96],
      [-1.822,3.676,3.086],
      [-3.51,-0.449,2.988],
      [4.262,1.415,3.638],
      [-4.731,-0.068,2.878],
      [-5.231,-1.355,2.85],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [6,7,0],
      [5,2,4],
      [1,6,0],
      [8,6,5],
      [5,9,8],
      [6,8,10],
      [10,7,6],
      [12,3,2],
      [3,12,11],
      [3,11,4],
      [13,4,11],
      [4,13,9],
      [9,5,4],
      [1,14,2],
      [12,2,14],
      [15,0,7],
      [7,10,15],
      [15,1,0],
      [1,15,14],
      [13,11,12],
      [8,9,12],
      [15,10,8],
      [12,14,8],
      [13,12,9],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.279,-3.617],[4.263,1.414]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.85,0.585]],
    depth: 0.41,
    arch: 0,
    crown: 3.49,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.822,3.674],[-3.51,-0.45]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-104-12185766-amsterdam",
  name: "Marnixstraat 104 (Amsterdam)",
  description: "Marnixstraat 104 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
