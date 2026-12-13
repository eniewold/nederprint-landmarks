// Den Texstraat 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179095",
  origin: [121505.12,485783.78],
  groundHeight: 44.208,
  groundSamplePoints: [[0.796,7.875],[-0.734,8.028],[2.326,7.721],[0.901,8.919]],
  groundNapM: 1.218,
  parts: [
  {
    vertices: [
      [2.408,-6.843,-0.55],
      [-3.713,-6.222,-0.55],
      [-2.398,6.842,-0.55],
      [3.722,6.226,-0.55],
      [3.117,0.21,-0.55],
      [2.92,-1.749,-0.55],
      [3.722,6.226,13.887],
      [-2.398,6.842,13.919],
      [-3.713,-6.222,14.248],
      [2.408,-6.843,14.216],
      [1.881,0.88,16.159],
      [1.881,0.88,14.032],
      [1.082,-1.739,14.102],
      [1.082,-1.739,16.17],
      [3.117,0.21,16.142],
      [3.117,0.21,14.038],
      [2.92,-1.749,16.144],
      [2.92,-1.749,14.088],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [1,2,4],
      [4,5,1],
      [2,7,6],
      [6,3,2],
      [7,2,1],
      [1,8,7],
      [9,1,0],
      [1,9,8],
      [10,11,12],
      [12,13,10],
      [11,10,14],
      [14,15,11],
      [3,6,4],
      [15,4,6],
      [15,14,17],
      [5,4,15],
      [16,17,14],
      [17,5,15],
      [16,12,17],
      [12,16,13],
      [5,17,0],
      [9,0,17],
      [14,10,13],
      [13,16,14],
      [7,8,12],
      [15,6,11],
      [9,17,12],
      [7,11,6],
      [9,12,8],
      [12,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.713,-6.225],[2.407,-6.845]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.9,0.643],[4.98,7.23,0.58],[8.13,10.38,0.58],[11.28,13.54,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.18,
    sill: true,
    ledge: 4.42,
  },
  {
    line: [[3.721,6.224],[-2.399,6.839]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.8,0.643],[4.88,7.06,0.58],[7.96,10.14,0.58],[11.04,13.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-47-amsterdam",
  name: "Den Texstraat 47 (Amsterdam)",
  description: "Den Texstraat 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00869/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
