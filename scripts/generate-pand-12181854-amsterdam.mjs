// Pand 12181854 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181854",
  origin: [122218.47,486534.89],
  groundHeight: 44.232,
  groundSamplePoints: [[-0.585,4.27],[-0.889,5.275],[-1.231,4.075],[-1.534,5.08]],
  groundNapM: 1.242,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122213,486528,122224,486542&WIDTH=22&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.45,3.17,1.77],
      [-2.13,2.395,1.77],
      [-0.45,-3.17,1.77],
      [-0.45,-3.17,-0.55],
      [-2.13,2.395,-0.55],
      [0.45,3.17,-0.55],
      [2.13,-2.39,1.77],
      [2.13,-2.39,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181854-amsterdam", "Pand 12181854 (Amsterdam)", "Pand 12181854 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
