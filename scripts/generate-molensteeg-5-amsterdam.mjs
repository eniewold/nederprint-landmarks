// Molensteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177914",
  origin: [121805.59,487419.16],
  groundHeight: 44.45,
  groundSamplePoints: [[-2.598,-5.801],[-3.628,-5.401],[-1.569,-6.2],[-2.978,-6.779]],
  groundNapM: 1.46,
  parts: [
  {
    vertices: [
      [0.655,5.519,-0.55],
      [3.903,4.392,-0.55],
      [-0.05,-5.337,-0.55],
      [-4.168,-3.739,-0.55],
      [0.229,4.701,-0.55],
      [3.526,3.465,-0.55],
      [0.655,5.519,2.69],
      [0.229,4.701,2.88],
      [3.526,3.465,10.958],
      [3.526,3.465,2.916],
      [0.229,4.701,10.931],
      [3.903,4.392,2.708],
      [-4.168,-3.739,11.006],
      [-0.05,-5.337,11.04],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [0,6,1],
      [11,1,6],
      [1,11,5],
      [9,5,11],
      [7,4,3],
      [7,12,10],
      [12,7,3],
      [12,3,2],
      [2,13,12],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,11,6],
      [10,12,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.169,-3.743],[-0.051,-5.341]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.0,0.72],[5.08,7.26,0.58],[8.16,10.33,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.97,
    sill: true,
    ledge: 4.52,
  },
  {
    line: [[3.902,4.388],[0.655,5.515]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-5-amsterdam",
  name: "Molensteeg 5 (Amsterdam)",
  description: "Molensteeg 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
