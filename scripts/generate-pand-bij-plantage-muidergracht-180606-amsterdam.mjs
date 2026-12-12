// Pand bij Plantage Muidergracht (180606) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180606",
  origin: [123140.65,486392.0],
  groundHeight: 43.653,
  groundSamplePoints: [[3.091,-4.611],[5.378,-3.084],[0.804,-6.138],[3.674,-5.484]],
  groundNapM: 0.663,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123130,486382,123151,486402&WIDTH=42&HEIGHT=40&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De westelijke strook van 3,30 m heeft een gesloten dak op 4,21 m volgens AHN6 en de luchtfoto. Het overige deel van de BAG-contour is een open erf en blijft vrij.",
  heightCheck: {"delta":[0.02,0.23,0.62],"coverage":0.274,"kind":"AHN6 DSM 0.5 m","count":77,"roofZones":[]},
  parts: [
  {
    vertices: [
      [0.5113,-4.7103,4.21],
      [-4.1536,2.2752,4.21],
      [-2.233,-6.543,4.21],
      [-2.233,-6.543,-0.55],
      [-4.1536,2.2752,-0.55],
      [0.5113,-4.7103,-0.55],
      [-6.8979,0.4426,4.21],
      [-6.8979,0.4426,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.233,-6.543],[0.511,-4.71]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.53,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-180606-amsterdam",
  name: "Pand bij Plantage Muidergracht (180606)",
  description: "De gevel aan de waterzijde is circa 3,3 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000832/equirectangular/panorama_4000.jpg"],
});
