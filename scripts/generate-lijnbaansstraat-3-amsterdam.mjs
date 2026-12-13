// Lijnbaansstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174343",
  origin: [120436.0,486987.31],
  groundHeight: 43.36,
  groundSamplePoints: [[-2.886,5.445],[-1.831,5.989],[-3.942,4.901],[-3.367,6.378]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [4.379,-3.144,-0.55],
      [0.18,-5.361,-0.55],
      [-4.379,3.144,-0.55],
      [-0.156,5.321,-0.55],
      [-3.781,3.454,-0.55],
      [0.658,-5.109,-0.55],
      [-0.156,5.321,5.958],
      [-3.781,3.454,5.945],
      [0.658,-5.109,10.19],
      [0.658,-5.109,5.995],
      [-3.781,3.454,10.155],
      [-4.379,3.144,10.826],
      [0.18,-5.361,10.73],
      [4.379,-3.144,6.008],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,3],
      [6,3,7],
      [7,10,9],
      [8,9,10],
      [12,2,1],
      [2,12,11],
      [2,11,7],
      [7,4,2],
      [10,7,11],
      [3,6,0],
      [13,0,6],
      [9,5,0],
      [0,13,9],
      [9,1,5],
      [9,8,12],
      [1,9,12],
      [6,7,9],
      [9,13,6],
      [10,11,12],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.157,5.333],[-4.379,3.157]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.68,0.514],[3.87,5.27,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 5.91,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[0.179,-5.349],[4.378,-3.132]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.514],[3.9,5.32,0.514]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-3-amsterdam",
  name: "Lijnbaansstraat 3 (Amsterdam)",
  description: "Lijnbaansstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
