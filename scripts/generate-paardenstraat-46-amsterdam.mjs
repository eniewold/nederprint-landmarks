// Paardenstraat 4–6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171134",
  origin: [121691.89,486652.6],
  groundHeight: 43.686,
  groundSamplePoints: [[5.135,-0.654],[5.345,0.484],[4.925,-1.793],[6.168,-0.845]],
  groundNapM: 0.696,
  parts: [
  {
    vertices: [
      [-3.549,2.685,-0.55],
      [4.229,1.856,-0.55],
      [3.388,-2.699,-0.55],
      [-4.031,-1.977,-0.55],
      [-3.781,0.44,-0.55],
      [3.831,-0.303,-0.55],
      [-3.549,2.685,12.165],
      [-3.781,0.44,15.838],
      [3.388,-2.699,12.021],
      [3.831,-0.303,15.83],
      [4.229,1.856,12.27],
      [-4.031,-1.977,12.022],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [7,8,9],
      [8,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.387,-2.686],[4.228,1.868]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.07,0.72],[4.26,6.29,0.65],[7.3,9.34,0.65],[10.35,12.38,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.02,
    sill: false,
    ledge: 3.59,
    top: {"center":2.32,"width":3.55,"peak":15.77,"eave":12.87,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.55,2.698],[-4.033,-1.965]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.506],[4.25,6.26,0.506],[7.27,9.29,0.506],[10.3,12.31,0.506]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "paardenstraat-46-amsterdam",
  name: "Paardenstraat 4–6 (Amsterdam)",
  description: "Paardenstraat 4–6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004789?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
