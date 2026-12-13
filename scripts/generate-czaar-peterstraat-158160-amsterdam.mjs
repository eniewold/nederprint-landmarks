// Czaar Peterstraat 158–160 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185393",
  origin: [123924.41,487092.36],
  groundHeight: 43.969,
  groundSamplePoints: [[-3.056,3.092],[-1.61,4.524],[-4.503,1.66],[-5.241,2.406]],
  groundNapM: 0.979,
  parts: [
  {
    vertices: [
      [0.786,4.997,-0.55],
      [5.008,0.734,-0.55],
      [-0.777,-4.992,-0.55],
      [-4.999,-0.729,-0.55],
      [2.984,2.778,-0.55],
      [-2.789,-2.961,-0.55],
      [5.008,0.734,11.975],
      [2.984,2.778,14.892],
      [-0.777,-4.992,12.025],
      [1.305,-2.563,14.133],
      [1.305,-2.563,12.271],
      [-0.097,-1.391,14.117],
      [-2.789,-2.961,14.925],
      [-0.455,-4.195,14.153],
      [-0.455,-4.195,12.365],
      [-0.521,-1.809,14.122],
      [-4.999,-0.729,11.827],
      [0.786,4.997,11.81],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [6,2,1],
      [2,6,8],
      [10,11,9],
      [8,5,2],
      [5,8,12],
      [9,14,10],
      [14,9,13],
      [14,13,15],
      [16,3,5],
      [5,12,16],
      [0,17,4],
      [7,4,17],
      [3,16,17],
      [17,0,3],
      [8,14,12],
      [15,12,14],
      [14,8,10],
      [12,15,11],
      [6,10,8],
      [7,12,11],
      [10,6,11],
      [7,11,6],
      [13,9,15],
      [11,15,9],
      [12,7,16],
      [17,16,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.786,4.996],[-4.999,-0.731]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.89,0.612],[4.08,5.93,0.612],[6.94,8.8,0.612],[9.81,11.66,0.612]],
    depth: 0.41,
    arch: 0,
    crown: 12.3,
    sill: false,
    ledge: 3.41,
  },
  {
    line: [[-0.778,-4.994],[5.007,0.732]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.94,0.612],[4.13,6.03,0.612],[7.04,8.93,0.612],[9.94,11.84,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-158160-amsterdam",
  name: "Czaar Peterstraat 158–160 (Amsterdam)",
  description: "Czaar Peterstraat 158–160 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00406/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
