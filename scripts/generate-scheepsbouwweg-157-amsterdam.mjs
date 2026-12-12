// Scheepsbouwweg 157 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249175",
  origin: [121818.64,491144.12],
  groundHeight: 44.226,
  groundSamplePoints: [[7.52,-2.089],[7.82,-1.004],[7.219,-3.173],[6.508,-1.808]],
  groundNapM: 1.236,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121809,491137,121828,491151&WIDTH=38&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De voorrand op 6,97 m ligt voor een terugliggende bovenste bouwlaag, met het hoofddak op 9.42 m volgens de AHN6-dwarsdoorsneden. De lage uitbouw aan de achterzijde ligt op 3,54 m.",
  heightCheck: {"delta":[0.02,0.04,0.54],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":124,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [4.9985,0.9453,9.42],
      [-3.6141,-1.3385,9.42],
      [3.7965,-3.3926,9.42],
      [3.7965,-3.3926,-0.55],
      [-3.6141,-1.3385,-0.55],
      [4.9985,0.9453,-0.55],
      [5.8079,0.7206,6.97],
      [4.9985,0.9453,6.97],
      [3.7965,-3.3926,6.97],
      [5.8079,0.7206,-0.55],
      [-2.4111,3.0028,9.42],
      [-2.4111,3.0028,-0.55],
      [-5.8064,-0.7308,3.54],
      [-3.6141,-1.3385,3.54],
      [-2.4111,3.0028,3.54],
      [-5.8064,-0.7308,-0.55],
      [4.606,-3.617,6.97],
      [4.606,-3.617,-0.55],
      [-4.6013,3.611,3.54],
      [-4.6013,3.611,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [3,5,9],
      [10,1,0],
      [5,4,11],
      [12,13,14],
      [11,4,15],
      [16,6,8],
      [3,9,17],
      [18,12,14],
      [11,15,19],
      [8,7,2],
      [2,7,0],
      [4,3,13],
      [13,3,1],
      [1,3,8],
      [1,8,2],
      [9,5,6],
      [6,5,7],
      [5,11,7],
      [7,11,0],
      [0,11,14],
      [0,14,10],
      [14,13,10],
      [10,13,1],
      [15,4,12],
      [12,4,13],
      [3,17,8],
      [8,17,16],
      [17,9,16],
      [16,9,6],
      [11,19,14],
      [14,19,18],
      [19,15,18],
      [18,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.606,-3.617],[5.808,0.721]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.93,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-157-amsterdam",
  name: "Scheepsbouwweg 157",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01416/equirectangular/panorama_4000.jpg"],
});
