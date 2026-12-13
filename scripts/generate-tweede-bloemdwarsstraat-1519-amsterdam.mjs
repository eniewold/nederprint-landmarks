// Tweede Bloemdwarsstraat 15–19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167942",
  origin: [120447.5,487425.69],
  groundHeight: 43.432,
  groundSamplePoints: [[-5.533,-0.08],[-8.02,6.319],[-3.047,-6.48],[-6.512,-0.461]],
  groundNapM: 0.442,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.185,-11.325,11.58],
      [3.51,-3.42,11.58],
      [-6.6,6.13,11.58],
      [-6.6,6.13,-0.55],
      [3.51,-3.42,-0.55],
      [0.185,-11.325,-0.55],
      [-3.895,15.26,11.58],
      [-3.895,15.26,-0.55],
      [-9.245,13.2,11.58],
      [-9.245,13.2,-0.55],
      [0.295,-11.295,11.58],
      [10.58,-8.915,11.58],
      [10.58,-8.915,-0.55],
      [0.295,-11.295,-0.55],
      [8.025,-1.78,11.58],
      [8.025,-1.78,-0.55],
      [0.7,-12.4,11.58],
      [0.7,-12.4,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [10,11,1],
      [4,12,13],
      [14,1,11],
      [12,4,15],
      [16,11,10],
      [13,12,17],
      [10,1,0],
      [5,4,13],
      [3,5,2],
      [2,5,0],
      [4,7,1],
      [1,7,6],
      [7,9,6],
      [6,9,8],
      [9,3,8],
      [8,3,2],
      [12,15,11],
      [11,15,14],
      [15,4,14],
      [14,4,1],
      [13,17,10],
      [10,17,16],
      [17,12,16],
      [16,12,11],
      [5,13,0],
      [0,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.248,13.208],[0.698,-12.391]],
    margin: 0.44,
    bays: 9,
    entrance: 4,
    storeys: [[0.53,2.7,0.682],[3.89,5.55,0.65],[6.57,8.23,0.65],[9.24,10.9,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.54,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[-3.9,15.269],[-9.248,13.208]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.7,0.612],[3.89,5.55,0.612],[6.57,8.23,0.612],[9.24,10.9,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-1519-amsterdam",
  name: "Tweede Bloemdwarsstraat 15–19 (Amsterdam)",
  description: "Tweede Bloemdwarsstraat 15–19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 9 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002569?volgnummer=2"],
});
