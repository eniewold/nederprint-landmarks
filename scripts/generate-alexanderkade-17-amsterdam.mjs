// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012242035",
  origin: [123263.29,486339.22],
  groundHeight: 44.046,
  groundSamplePoints: [[-3.753,3.928],[-5.636,2.217],[-1.871,5.64],[-4.46,4.705]],
  groundNapM: 1.056,
  parts: [
  {
    vertices: [
      [6.649,0.591,-0.55],
      [-0.946,-6.449,-0.55],
      [-6.614,-0.495,-0.55],
      [-0.972,4.716,-0.55],
      [0.916,6.352,-0.55],
      [-1.41,-5.96,-0.55],
      [-5.728,-1.425,-0.55],
      [1.676,-1.913,3.698],
      [1.676,-1.913,3.022],
      [-1.695,1.831,3.029],
      [-1.695,1.831,3.709],
      [-6.614,-0.495,3.393],
      [-5.728,-1.425,3.389],
      [-5.728,-1.425,4.167],
      [0.916,6.352,2.686],
      [-0.972,4.716,2.86],
      [6.649,0.591,2.647],
      [-0.946,-6.449,3.366],
      [-1.41,-5.96,3.368],
      [-1.41,-5.96,4.138],
    ],
    faces: [
      [3,4,0],
      [0,1,5],
      [6,2,3],
      [3,0,5],
      [5,6,3],
      [9,10,7],
      [7,8,9],
      [12,2,6],
      [2,12,11],
      [12,13,10],
      [10,9,12],
      [3,15,14],
      [14,4,3],
      [4,14,16],
      [16,0,4],
      [2,11,15],
      [15,3,2],
      [16,1,0],
      [1,16,17],
      [17,5,1],
      [5,17,18],
      [18,6,5],
      [12,19,13],
      [6,18,12],
      [19,12,18],
      [8,7,18],
      [19,18,7],
      [10,13,7],
      [19,7,13],
      [11,12,9],
      [14,15,16],
      [18,17,8],
      [11,9,15],
      [16,8,17],
      [9,8,15],
      [8,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.946,-6.449],[6.649,0.591]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,2.56,0.74,3,0]],
    depth: 0.41,
    bands: [3.06],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[0.916,6.352],[-6.614,-0.495]],
    bays: 3,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,2.57,0.74,3,0]],
    depth: 0.41,
    bands: [3.07],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-6.614,-0.495],[-0.946,-6.449]],
    bays: 3,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.45,0.74,3,0]],
    depth: 0.41,
    bands: [3.95],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[6.649,0.591],[0.916,6.352]],
    bays: 3,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,2.37,0.74,3,0]],
    depth: 0.41,
    bands: [],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "alexanderkade-17-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
