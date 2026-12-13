// Oude Nieuwstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175113",
  origin: [121279.57,487709.08],
  groundHeight: 43.671,
  groundSamplePoints: [[-3.567,2.135],[-4.353,1.152],[-2.781,3.119],[-4.387,2.791]],
  groundNapM: 0.681,
  parts: [
  {
    vertices: [
      [-4.083,-0.69,-0.55],
      [-4.059,-0.637,-0.55],
      [-0.939,3.245,-0.55],
      [3.761,0.906,-0.55],
      [1.446,-3.337,-0.55],
      [2.595,-1.23,-0.55],
      [2.846,1.361,-0.55],
      [-2.502,1.3,-0.55],
      [-4.059,-0.637,9.541],
      [-4.083,-0.69,9.47],
      [1.446,-3.337,9.572],
      [-2.502,1.3,12.465],
      [-0.939,3.245,9.32],
      [2.846,1.361,9.323],
      [3.761,0.906,14.464],
      [2.846,1.361,14.4],
      [1.91,-0.89,12.462],
      [1.91,-0.89,14.244],
      [2.595,-1.23,12.462],
      [2.595,-1.23,14.293],
    ],
    faces: [
      [5,7,6],
      [7,2,6],
      [6,3,5],
      [1,4,0],
      [4,7,5],
      [7,4,1],
      [9,1,0],
      [1,9,8],
      [9,0,4],
      [4,10,9],
      [8,7,1],
      [7,8,11],
      [12,2,7],
      [7,11,12],
      [2,12,6],
      [13,6,12],
      [13,15,14],
      [3,6,13],
      [13,14,3],
      [15,13,16],
      [16,17,15],
      [17,16,18],
      [18,19,17],
      [5,18,10],
      [10,4,5],
      [3,14,18],
      [18,5,3],
      [19,18,14],
      [12,11,16],
      [16,13,12],
      [10,18,16],
      [10,11,8],
      [8,9,10],
      [11,10,16],
      [15,17,14],
      [19,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.94,3.26],[-4.085,-0.675]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.62,0.548],[4.7,6.61,0.548],[7.51,9.42,0.548]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.06,
    sill: true,
    ledge: 4.14,
    top: {"center":2.52,"width":3.96,"peak":12.45,"eave":9.91,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-nieuwstraat-19-amsterdam",
  name: "Oude Nieuwstraat 19 (Amsterdam)",
  description: "Oude Nieuwstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
