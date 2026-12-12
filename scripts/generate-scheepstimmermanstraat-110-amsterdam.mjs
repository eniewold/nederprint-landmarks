// Scheepstimmermanstraat 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012150841",
  origin: [125295.19,487251.74],
  groundHeight: 44.23,
  groundSamplePoints: [[-3.587,-4.695],[4.969,-3.192]],
  groundNapM: 1.24,
  parts: [
  {
    vertices: [
      [-4.327,7.345,-0.55],
      [1.567,8.39,-0.55],
      [4.329,-7.372,-0.55],
      [-1.569,-8.407,-0.55],
      [-3.157,0.666,-0.55],
      [2.673,2.077,-0.55],
      [3.681,-3.677,-0.55],
      [-2.243,-4.557,-0.55],
      [-4.327,7.345,10.005],
      [-3.157,0.666,9.944],
      [2.673,2.077,10.381],
      [2.673,2.077,9.985],
      [-3.157,0.666,10.487],
      [-2.243,-4.557,8.54],
      [-2.243,-4.557,11.987],
      [3.681,-3.677,8.547],
      [3.681,-3.677,12.033],
      [1.567,8.39,10.041],
      [-1.569,-8.407,8.517],
      [4.329,-7.372,8.525],
    ],
    faces: [
      [5,0,1],
      [4,5,6],
      [6,2,3],
      [6,7,4],
      [0,5,4],
      [7,6,3],
      [9,0,4],
      [0,9,8],
      [9,12,10],
      [10,11,9],
      [13,4,7],
      [13,14,12],
      [4,13,9],
      [9,13,12],
      [14,13,15],
      [15,16,14],
      [0,8,1],
      [17,1,8],
      [1,17,11],
      [11,5,1],
      [18,3,2],
      [2,19,18],
      [6,15,19],
      [19,2,6],
      [11,10,15],
      [6,5,15],
      [16,15,10],
      [11,15,5],
      [18,7,3],
      [7,18,13],
      [8,9,11],
      [11,17,8],
      [12,14,16],
      [16,10,12],
      [19,15,18],
      [13,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.568,-8.4],[4.329,-7.365]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.61,0.72],[3.8,5.32,0.65],[6.33,7.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.48,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-110-amsterdam",
  name: "Scheepstimmermanstraat 110",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
