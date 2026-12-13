// Rozengracht 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174282",
  origin: [120342.08,487305.02],
  groundHeight: 43.436,
  groundSamplePoints: [[-4.805,-1.917],[-4.246,-3.407],[-5.363,-0.428],[-5.788,-2.286]],
  groundNapM: 0.446,
  parts: [
  {
    vertices: [
      [-4.656,1.522,-0.55],
      [2.825,4.327,-0.55],
      [4.319,0.342,-0.55],
      [3.26,-0.082,-0.55],
      [3.991,-2.03,-0.55],
      [-2.423,-4.435,-0.55],
      [-0.089,-3.561,-0.55],
      [-2.189,2.446,-0.55],
      [2.825,4.327,7.024],
      [-2.189,2.446,11.084],
      [3.26,-0.082,7.826],
      [4.319,0.342,6.963],
      [-4.656,1.522,6.918],
      [-2.423,-4.435,7.159],
      [3.991,-2.03,7.796],
      [-0.089,-3.561,11.1],
    ],
    faces: [
      [6,5,0],
      [3,1,2],
      [3,4,6],
      [6,0,7],
      [1,3,7],
      [3,6,7],
      [7,9,8],
      [8,1,7],
      [11,3,2],
      [3,11,10],
      [1,8,11],
      [11,2,1],
      [12,0,5],
      [5,13,12],
      [3,10,14],
      [14,4,3],
      [14,6,4],
      [6,14,15],
      [0,12,7],
      [9,7,12],
      [13,5,6],
      [6,15,13],
      [8,9,10],
      [10,11,8],
      [15,14,10],
      [15,10,9],
      [12,15,9],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.657,1.535],[-2.424,-4.422]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.61,0.657],[4.8,7.12,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.76,
    sill: false,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-153-amsterdam",
  name: "Rozengracht 153 (Amsterdam)",
  description: "Rozengracht 153 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
