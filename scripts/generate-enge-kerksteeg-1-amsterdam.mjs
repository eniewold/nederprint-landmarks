// Enge Kerksteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172027",
  origin: [121667.4,487547.63],
  groundHeight: 44.512,
  groundSamplePoints: [[-2.373,-4.794],[-1.299,-5.365],[-3.447,-4.224],[-2.866,-5.721]],
  groundNapM: 1.522,
  parts: [
  {
    vertices: [
      [4.195,2.115,-0.55],
      [0.409,-4.739,-0.55],
      [-3.888,-2.458,-0.55],
      [-2.058,0.771,-0.55],
      [-2.901,1.259,-0.55],
      [-0.831,4.63,-0.55],
      [0.648,3.726,-0.55],
      [2.048,3.09,-0.55],
      [-1.085,-3.946,-0.55],
      [0.648,3.726,11.72],
      [-0.831,4.63,9.09],
      [2.048,3.09,14.075],
      [-2.901,1.259,8.266],
      [-2.058,0.771,9.75],
      [-3.888,-2.458,9.175],
      [-1.085,-3.946,14.021],
      [0.409,-4.739,9.625],
      [4.195,2.115,7.931],
    ],
    faces: [
      [3,0,1],
      [3,8,2],
      [3,4,5],
      [0,3,7],
      [8,3,1],
      [3,5,6],
      [7,3,6],
      [5,10,6],
      [9,6,10],
      [6,9,7],
      [11,7,9],
      [12,5,4],
      [5,12,10],
      [12,4,3],
      [3,13,12],
      [14,3,2],
      [3,14,13],
      [14,2,8],
      [8,15,14],
      [0,17,1],
      [16,1,17],
      [16,8,1],
      [8,16,15],
      [7,11,17],
      [17,0,7],
      [13,11,9],
      [13,10,12],
      [13,14,15],
      [10,13,9],
      [11,13,15],
      [16,17,15],
      [11,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.888,-2.461],[0.408,-4.743]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.89,0.528],[4.97,7.07,0.528],[7.97,10.07,0.528]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.71,
    sill: true,
    ledge: 4.41,
    top: {"center":2.43,"width":3.78,"peak":13.77,"eave":10.56,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "enge-kerksteeg-1-amsterdam",
  name: "Enge Kerksteeg 1 (Amsterdam)",
  description: "Enge Kerksteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002837?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
