// Kazernestraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180518",
  origin: [123290.28,486335.55],
  groundHeight: 44.149,
  groundSamplePoints: [[5.449,5.521],[6.463,4.501],[4.435,6.541],[6.194,6.261]],
  groundNapM: 1.159,
  parts: [
  {
    vertices: [
      [2.461,6.608,-0.55],
      [6.516,2.529,-0.55],
      [-2.952,-6.894,-0.55],
      [-5.063,-4.773,-0.55],
      [-4.212,-3.926,-0.55],
      [-6.159,-1.969,-0.55],
      [5.264,1.284,-0.55],
      [-2.514,-6.457,-0.55],
      [-4.271,-3.985,-0.55],
      [1.214,5.368,-0.55],
      [6.516,2.529,12.741],
      [2.461,6.608,12.776],
      [1.214,5.368,15.832],
      [-4.271,-3.985,16.036],
      [-4.271,-3.985,13.099],
      [-2.514,-6.457,13.082],
      [-2.514,-6.457,16.034],
      [-5.063,-4.773,12.835],
      [-6.159,-1.969,16.045],
      [-4.212,-3.926,16.034],
      [-2.952,-6.894,12.936],
      [5.264,1.284,15.81],
    ],
    faces: [
      [9,1,6],
      [7,2,3],
      [4,5,9],
      [1,9,0],
      [8,7,3],
      [4,9,6],
      [4,7,8],
      [7,4,6],
      [0,11,10],
      [10,1,0],
      [9,12,11],
      [11,0,9],
      [16,14,15],
      [14,16,13],
      [3,17,8],
      [14,8,17],
      [5,18,12],
      [12,9,5],
      [19,5,4],
      [5,19,18],
      [14,13,19],
      [4,8,14],
      [14,19,4],
      [17,3,2],
      [2,20,17],
      [10,6,1],
      [6,10,21],
      [15,7,6],
      [15,21,16],
      [21,15,6],
      [20,2,7],
      [7,15,20],
      [11,12,10],
      [21,10,12],
      [19,13,16],
      [12,18,19],
      [16,21,19],
      [12,19,21],
      [14,17,15],
      [20,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.516,2.529],[2.461,6.608]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.53,0.57,2,0.37],[4.55,6.68,0.57,2,0],[7.7,9.83,0.57,2,0],[10.85,12.98,0.57,2,0]],
    depth: 0.41,
    bands: [4.12,13.48],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.063,-4.773],[-2.952,-6.894]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.34,0.57,1,0.37],[4.37,6.36,0.57,1,0],[7.38,9.37,0.57,1,0],[10.39,12.38,0.57,1,0]],
    depth: 0.29,
    bands: [12.88],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-6.159,-1.969],[-4.271,-3.985]],
    bays: 1,
    margin: 0.45,
    entrance: -1,
    storeys: [[0.81,3.28,0.57,1,0.37],[4.3,6.31,0.57,1,0],[7.33,9.33,0.57,1,0],[10.35,12.36,0.57,1,0],[13.38,15.38,0.57,1,0]],
    depth: 0.29,
    bands: [15.88],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "kazernestraat-20-amsterdam",
  name: "Kazernestraat 20 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00588/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003981?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00585/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00591/equirectangular/panorama_4000.jpg"],
});
