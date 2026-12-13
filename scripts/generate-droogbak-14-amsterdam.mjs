// Droogbak 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171150",
  origin: [121371.21,488144.4],
  groundHeight: 44.525,
  groundSamplePoints: [[4.451,5.819],[5.398,4.919],[3.504,6.719],[5.175,6.58]],
  groundNapM: 1.535,
  parts: [
  {
    vertices: [
      [1.628,6.634,-0.55],
      [5.415,3.033,-0.55],
      [-0.642,-5.605,-0.55],
      [-2.745,-4.129,-0.55],
      [-3.867,-5.784,-0.55],
      [-5.935,-4.331,-0.55],
      [-4.942,-2.891,-0.55],
      [3.529,4.827,-0.55],
      [-2.822,-4.243,-0.55],
      [-3.867,-5.784,13.004],
      [-2.822,-4.243,13.014],
      [-5.935,-4.331,13.035],
      [-2.745,-4.129,17.409],
      [-2.745,-4.129,17.311],
      [-0.642,-5.605,14.836],
      [5.415,3.033,14.572],
      [-4.942,-2.891,13.044],
      [3.529,4.827,17.141],
      [-4.942,-2.891,14.855],
      [-2.822,-4.243,17.315],
      [1.628,6.634,14.593],
    ],
    faces: [
      [6,0,7],
      [3,1,2],
      [6,8,4],
      [4,5,6],
      [1,3,7],
      [8,6,3],
      [6,7,3],
      [8,10,9],
      [9,4,8],
      [9,5,4],
      [5,9,11],
      [14,3,2],
      [13,14,12],
      [3,14,13],
      [1,15,2],
      [14,2,15],
      [11,6,5],
      [6,11,16],
      [7,17,15],
      [15,1,7],
      [13,12,17],
      [18,16,10],
      [10,19,18],
      [3,13,10],
      [10,8,3],
      [19,10,13],
      [0,20,7],
      [17,7,20],
      [16,0,6],
      [16,18,20],
      [0,16,20],
      [14,15,12],
      [17,12,15],
      [11,9,16],
      [10,16,9],
      [13,17,18],
      [18,19,13],
      [20,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.415,3.04],[1.627,6.641]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.45,0.567],[4.97,7.45,0.567],[8.35,10.84,0.567],[11.74,14.22,0.567]],
    depth: 0.41,
    arch: 0,
    crown: 15.14,
    sill: true,
    ledge: 4.69,
    top: {"center":2.61,"width":4.15,"peak":17.53,"eave":14.99,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "droogbak-14-amsterdam",
  name: "Droogbak 14 (Amsterdam)",
  description: "Droogbak 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02803/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003311?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
