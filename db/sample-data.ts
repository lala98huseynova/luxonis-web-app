const sampleData = {
  products: [
    {
      id: 1,
      name: "OAK 4 D",
      slug: "oak-4-d",
      description:
        " is the most advanced stereo vision and edge inference camera we have produced. A true standalone device running Luxonis OS, the OAK 4 D combines an elegant design, industrial grade materials, and industry leading compute in a single unit.",
      images: [
        "/OAK_D_1.webp",
        "/OAK_D_2.webp",
        "/OAK_D_3.webp",
        "/OAK_D_4.webp",
        "/OAK_D_5.webp",
      ],
      price: 849,
      vatPrice: 1027.29,
      category: "depth cameras",
      brand: "Luxonis",
      new: true,
      inStock: true,
      quantity: "51-100",
      isFeatured: true,
      features: [
        "6-core CPU, 8GB RAM, 128GB of storage",
        "52 TOPS for AI inferencing",
        "48MP RGB camera",
        "Microphone",
        "Both USB3 and PoE for power and communication",
        "Status LED",
        "IP67 Rating",
        "Running Linux based Luxonis OS",
        "9-axis IMU",
      ],
      sku: "OAK-4-D-AF",
      specifications: {
        "Auto Focus": "Auto Focus",
        "Fixed Focus": "Fixed Focus",
        Wide: "Wide",
      },
      pairsWith: {
        name: "FSync Y-adapter",
        slug: "fsync-y-adapter",
        price: 29,
        vatPrice: 35.09,
        image: ["/fsync.webp"],
      },

      tabs: [
        {
          title: "Description",
          contentHeader:
            "is the ultimate edge inference, stereo vision camera. This standalone device is perfect for robotic vision and automated systems, combining stereo depth camera and high-resolution color camera with on-device Neural Network inferencing and Computer Vision capabilities.",
          content: [
            "RVC4 on-board features:",
            "6-core ARM CPU (QC 8-series), 8GB RAM, 128GB of storage",
            "Operated by Luxonis OS, based on Linux kernel 5.15",
            "Computer vision: warp (undistortion), resize, crop via ImageManip node, edge detection, feature tracking. You can also run custom CV functions",
            "AI: DSP: 48 TOPS (INT8) / 12 TOPS (FP16), GPU: 4 TOPS (FP16)",
            "Stereo depth perception with filtering, post-processing, RGB-depth alignment, and high configurability",
            "Object tracking: 2D and 3D tracking with ObjectTracker node",
            "Specifications: Base line: 75 mm, Ideal depth range: 70 cm - 12 m, Power consumption: up to 25W",
            "Housing: Industrial grade aluminum with Front Gorilla Glass, Water resistance enclosure with IP67 rating",
            'Mounts: 1/4" tripod mount, 75mm M4 Vesa mount on back and bottom cover',
            "Dimensions: 143.5 x 42.5 x 67.3 mm, Weight: 674g",
          ],
        },
        {
          title: "Technical Specifications",
          content: {
            sensorTable: {
              caption: "Sensor specification",
              headers: [
                "Auto Focus",
                "Fixed Focus",
                "Wide",
                "Stereo Pair",
                "Stereo Pair - Wide",
              ],
              rows: [
                {
                  property: "Sensor",
                  values: [
                    "IMX586 (PY237)",
                    "IMX586 (PY261)",
                    "IMX586 (PY262)",
                    "OV9282 (PY238)",
                    "OV9282 (PY265)",
                  ],
                },
                {
                  property: "DFOV",
                  values: ["82.4˚", "82.4˚", "120.0˚", "84.5°", "149.2°"],
                },
                {
                  property: "Max resolution",
                  values: [
                    "48MP (8000x6000)",
                    "48MP (8000x6000)",
                    "48MP (8000x6000)",
                    "1MP (1280x800)",
                    "1MP (1280x800)",
                  ],
                },
                { property: "Focus", values: ["AF", "FF", "FF", "FF", "FF"] },
                {
                  property: "Max Framerate",
                  values: ["480 FPS", "480 FPS", "480 FPS", "60 FPS", "60 FPS"],
                },
                {
                  property: "Spectral range",
                  values: [
                    "Visible",
                    "Visible",
                    "Visible",
                    "Visible",
                    "Visible",
                  ],
                },
                {
                  property: "Shutter Type",
                  values: ["Rolling", "Rolling", "Rolling", "Global", "Global"],
                },
                {
                  property: "Sensor size",
                  values: ['1/2"', '1/2"', '1/2"', '1/4"', '1/4"'],
                },
                {
                  property: "F-number",
                  values: [
                    "1.79 ±5%",
                    "1.79 ±5%",
                    "1.79 ±5%",
                    "2.0 ±5%",
                    "2.0 ±5%",
                  ],
                },
                {
                  property: "Effective Focal Length",
                  values: ["4.74mm", "4.74mm", "4.74mm", "2.35mm", "1.69mm"],
                },
                {
                  property: "Pixel size",
                  values: ["0.8µm", "0.8µm", "0.8µm", "3.0µm", "3.0µm"],
                },
              ],
            },
            stereoDepth: [
              { label: "Baseline", value: "7.5 cm" },
              { label: "Ideal depth range", value: "70 cm - 12 m" },
              {
                label: "MinZ (approx)",
                value: "~20cm - ~70cm depending on resolution",
              },
              { label: "Depth accuracy NFOV <4m", value: "<1.5%" },
              { label: "Depth accuracy 4–8m", value: "<3%" },
              { label: "Depth accuracy 8–12m", value: "<6%" },
            ],
            connectivity: [
              {
                label: "PoE",
                value: "802.3at Class 3, up to 2.5Gbps (PoE Ethernet)",
              },
              {
                label: "M12 PoE connector",
                value:
                  "Used for power + 2.5Gbps data, maintains water resistance",
              },
              {
                label: "M8 IO connector",
                value: "USB2 (D+/D-), IOs (FSIN/STROBE), I2C, 2x GPIO",
              },
              { label: "USB-C", value: "USB 3.2 Gen2, 10Gbps power + data" },
            ],
            environmental: [
              { label: "Water resistance", value: "IP67 rated enclosure" },
              { label: "Power consumption", value: "1.5W − 25W" },
              { label: "Operating temperature", value: "-20°C to 50°C" },
              {
                label: "Vibration Standards",
                value: "ISO 19014-3:2018 Section 5.6.2, IEC 60068-2-14",
              },
              {
                label: "Shock Standards",
                value: "ISO 19014-3:2018 Section 5.7",
              },
              { label: "Ingress Protection (IP)", value: "IEC 60529" },
              {
                label: "EMC Standards",
                value:
                  "EN 55032:2015 + A11:2020 — Class A, EN 55035:2017 + A11:2020",
              },
              {
                label: "Safety Standards",
                value:
                  "EN 62368-1:2020 + A11:2020, IEC 62368-1:2018 (3rd Edition)",
              },
              {
                label: "Thermal Shock",
                value: "ISO 16750-4 (−40°C to +60°C), ISO 19014 IEC 60068-2-14",
              },
              { label: "Salt Spray", value: "ISO 9227:2017 — Method NSS" },
              {
                label: "Chemical Resistance",
                value: "SAE J1455, 4.4.3.1; ISO 4628-1,3",
              },
              {
                label: "Environmental Compliance",
                value: "RoHS Directive 2015/863",
              },
            ],
          },
        },
        {
          title: "Package Includes",
          content: ["1 OAK 4 D", "M12 plug to RJ45 cable, 2m"],
        },
        {
          title: "Files",
          content: [
            {
              label: "3D model",
              description: "downloads zipped STEP file",
              file: "/files/oak-4-d-models.zip",
            },
          ],
        },
      ],
    },
  ],
};

export default sampleData;
