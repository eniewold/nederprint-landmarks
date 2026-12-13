// Sint Nicolaasstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168258",
  origin: [121348.37,487557.6],
  groundHeight: 44.123,
  groundSamplePoints: [[1.273,-8.504],[2.693,-8.282],[-0.147,-8.726],[1.435,-9.541]],
  groundNapM: 1.133,
  parts: [
  {
    vertices: [
      [-3.699,6.822,-0.55],
      [1.46,7.927,-0.55],
      [3.906,-6.739,-0.55],
      [-1.775,-7.628,-0.55],
      [-2.311,-3.598,-0.55],
      [3.156,-2.245,-0.55],
      [-3.476,5.148,-0.55],
      [1.741,6.239,-0.55],
      [1.741,6.239,13.702],
      [1.46,7.927,10.719],
      [3.156,-2.245,13.572],
      [3.156,-2.245,1.23],
      [-3.476,5.148,13.692],
      [-2.311,-3.598,10.396],
      [-2.311,-3.598,13.559],
      [-3.699,6.822,10.751],
      [-1.775,-7.628,10.393],
      [3.906,-6.739,1.145],
    ],
    faces: [
      [4,2,3],
      [7,0,1],
      [2,4,5],
      [0,7,6],
      [6,5,4],
      [5,6,7],
      [1,9,7],
      [8,7,9],
      [7,8,11],
      [11,5,7],
      [10,11,8],
      [13,6,4],
      [13,14,12],
      [6,13,12],
      [10,13,11],
      [13,10,14],
      [0,15,9],
      [9,1,0],
      [17,3,2],
      [3,17,16],
      [16,4,3],
      [4,16,13],
      [15,0,6],
      [6,12,15],
      [5,11,17],
      [17,2,5],
      [9,15,12],
      [12,8,9],
      [14,10,12],
      [8,12,10],
      [13,16,17],
      [17,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.458,7.94],[-3.701,6.836]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.572],[3.9,5.58,0.572],[6.59,8.26,0.572],[9.27,10.95,0.572]],
    depth: 0.41,
    arch: 0,
    crown: 11.59,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[-1.776,-7.614],[3.904,-6.726]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.94,0.614],[4.13,5.78,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-nicolaasstraat-23-amsterdam",
  name: "Sint Nicolaasstraat 23 (Amsterdam)",
  description: "Sint Nicolaasstraat 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000408/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005017?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
