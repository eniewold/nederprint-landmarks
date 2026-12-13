// Looiersgracht 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170067",
  origin: [120518.47,486880.28],
  groundHeight: 44.057,
  groundSamplePoints: [[0.466,6.572],[2.064,7.401],[-1.131,5.742],[-0.65,6.119]],
  groundNapM: 1.067,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-6.085,8.235,9.614],
      [-8.295,7.06,9.614],
      [-2.105,3.715,9.614],
      [-2.105,3.715,-0.55],
      [-8.295,7.06,-0.55],
      [-6.085,8.235,-0.55],
      [-9.62,6.355,9.614],
      [-9.62,6.355,-0.55],
      [-1.14,-9.975,9.614],
      [-1.14,-9.975,-0.55],
      [-7.58,11.115,9.614],
      [-9.79,9.945,9.614],
      [-9.79,9.945,-0.55],
      [-7.58,11.115,-0.55],
      [-4.8,8.91,9.614],
      [-4.8,8.91,-0.55],
      [10.09,-4.13,9.614],
      [10.09,-4.13,-0.55],
      [4.285,7.03,9.614],
      [4.285,7.03,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [0,10,11],
      [12,13,5],
      [1,0,11],
      [12,5,4],
      [14,0,2],
      [3,5,15],
      [8,16,2],
      [3,17,9],
      [18,2,16],
      [17,3,19],
      [4,7,1],
      [1,7,6],
      [7,9,6],
      [6,9,8],
      [5,13,0],
      [0,13,10],
      [13,12,10],
      [10,12,11],
      [12,4,11],
      [11,4,1],
      [3,15,2],
      [2,15,14],
      [15,5,14],
      [14,5,0],
      [9,17,8],
      [8,17,16],
      [17,19,16],
      [16,19,18],
      [19,3,18],
      [18,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.283,7.032],[-2.106,3.715]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.702],[4.17,6.05,0.65],[7.06,8.93,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.57,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "looiersgracht-52-amsterdam",
  name: "Looiersgracht 52 (Amsterdam)",
  description: "Looiersgracht 52 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004204?volgnummer=2","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
