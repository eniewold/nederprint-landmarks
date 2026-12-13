// Plantage Middenlaan 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181446",
  origin: [122481.8,486711.66],
  groundHeight: 43.665,
  groundSamplePoints: [[-3.687,-6.248],[-5.057,-5.471],[-2.317,-7.025],[-4.205,-7.162]],
  groundNapM: 0.675,
  parts: [
  {
    vertices: [
      [-0.28,-6.615,-0.55],
      [-5.761,-3.507,-0.55],
      [-0.134,6.311,-0.55],
      [3.853,4.03,-0.55],
      [4.456,5.082,-0.55],
      [5.237,4.635,-0.55],
      [5.746,5.526,-0.55],
      [6.44,5.129,-0.55],
      [-5.761,-3.507,16.016],
      [-0.28,-6.615,16.129],
      [5.746,5.526,16.268],
      [5.237,4.635,16.257],
      [6.44,5.129,16.283],
      [4.456,5.082,16.241],
      [3.853,4.03,16.227],
      [-0.134,6.311,16.145],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,3,0],
      [0,5,7],
      [5,0,3],
      [8,1,0],
      [0,9,8],
      [11,6,5],
      [6,11,10],
      [6,10,7],
      [12,7,10],
      [7,12,9],
      [9,0,7],
      [4,13,5],
      [11,5,13],
      [14,4,3],
      [4,14,13],
      [2,15,3],
      [14,3,15],
      [8,2,1],
      [2,8,15],
      [11,13,14],
      [12,10,11],
      [8,9,14],
      [14,15,8],
      [12,11,9],
      [14,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.761,-3.52],[-0.281,-6.628]],
    bays: 3,
    margin: 0.36,
    entrance: 2,
    storeys: [[0.84,5.65,0.61,3,0.32],[6.67,10.56,0.61,3,0],[11.58,15.48,0.61,3,0]],
    depth: 0.48,
    bands: [6.24,15.98],
    sill: true,
    pilasters: 3,
  },
  {
    line: [[3.852,4.016],[-0.135,6.298]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.32,0.61,1,0.34],[5.34,8.07,0.61,1,0],[9.09,11.83,0.61,1,0],[12.85,15.58,0.61,1,0]],
    depth: 0.36,
    bands: [16.08],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "plantage-middenlaan-1-amsterdam",
  name: "Plantage Middenlaan 1 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01031/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
