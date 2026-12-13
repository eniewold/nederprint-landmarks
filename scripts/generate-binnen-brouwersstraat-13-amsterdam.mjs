// Binnen Brouwersstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179917",
  origin: [121200.68,488141.1],
  groundHeight: 44.713,
  groundSamplePoints: [[1.55,3.445],[4.186,2.428],[-1.085,4.462],[1.928,4.424]],
  groundNapM: 1.723,
  parts: [
  {
    vertices: [
      [-4.206,4.212,-0.55],
      [6.336,0.145,-0.55],
      [4.528,-4.294,-0.55],
      [-6.603,-0.012,-0.55],
      [1.571,-3.156,-0.55],
      [2.784,1.516,-0.55],
      [-4.98,2.848,-0.55],
      [1.571,-3.156,6.234],
      [1.571,-3.156,5.524],
      [2.369,-0.083,5.39],
      [2.369,-0.083,10.801],
      [-4.98,2.848,10.762],
      [-6.603,-0.012,6.033],
      [-4.206,4.212,8.587],
      [4.528,-4.294,5.677],
      [6.336,0.145,5.504],
      [2.784,1.516,8.507],
      [2.784,1.516,5.321],
    ],
    faces: [
      [4,3,6],
      [6,0,5],
      [4,1,2],
      [5,4,6],
      [1,4,5],
      [9,10,7],
      [7,8,9],
      [12,6,3],
      [6,12,11],
      [13,0,6],
      [6,11,13],
      [1,15,2],
      [14,2,15],
      [8,3,4],
      [8,7,12],
      [3,8,12],
      [0,13,17],
      [17,5,0],
      [16,17,13],
      [5,17,1],
      [15,1,17],
      [8,4,2],
      [2,14,8],
      [17,16,9],
      [10,9,16],
      [11,7,10],
      [7,11,12],
      [13,11,10],
      [10,16,13],
      [14,15,9],
      [9,8,14],
      [17,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.207,4.219],[-6.605,-0.006]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.69,0.527],[4.88,7.02,0.527]],
    depth: 0.41,
    arch: 0,
    crown: 7.38,
    sill: false,
    ledge: 3.93,
    top: {"center":2.43,"width":3.78,"peak":12.5,"eave":7.23,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.527,-4.287],[6.335,0.151]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.519],[3.66,4.85,0.519]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-brouwersstraat-13-amsterdam",
  name: "Binnen Brouwersstraat 13 (Amsterdam)",
  description: "Binnen Brouwersstraat 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02551/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002940?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
