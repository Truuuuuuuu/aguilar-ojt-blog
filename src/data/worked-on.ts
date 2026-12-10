// Slides for the Home page "05 - What I worked on" carousels.
// Image paths point at the originals in /public; Home shows the resized copies.

export interface WorkSlide {
  id: number
  title: string
  description: string
  image: string
}

export interface WorkTopic {
  title: string
  slides: WorkSlide[]
}

export const cctvWork: WorkTopic = {
  title: "CCTV Wiring & Installation",
  slides: [
    {
      id: 1,
      title: "Wiring the Cameras",
      description:
        "Ran and connected the cable lines from each camera, making sure every connection was secure.",
      image: "/weekly-images/week1/week1D.jpeg",
    },
    {
      id: 2,
      title: "DVR Connection",
      description:
        "Connected the cameras to the Digital Video Recorder (DVR), which records and manages all feeds.",
      image: "/weekly-images/week1/week1D2.jpeg",
    },
    {
      id: 3,
      title: "Configuration & Setup",
      description:
        "Set up the CCTV system after relocating it, getting each camera back online.",
      image: "/weekly-images/week5/week5C.jpeg",
    },
    {
      id: 4,
      title: "Network & Interface",
      description:
        "Configured the CCTV network connection and navigated the DVR interface through a monitor.",
      image: "/weekly-images/week5/week5D.jpeg",
    },
    {
      id: 5,
      title: "Installing New Cameras",
      description:
        "Mounted additional cameras in the IT department and the Casiguran branch to widen coverage.",
      image: "/weekly-images/week10/week10D.jpeg",
    },
    {
      id: 6,
      title: "Working Preview",
      description:
        "Tested the live feed on the monitor to confirm every camera was installed and working.",
      image: "/weekly-images/week1/week1D3.jpeg",
    },
  ],
}

export const networkWork: WorkTopic = {
  title: "Internet, LAN Cable & Cable Management",
  slides: [
    {
      id: 1,
      title: "Making a LAN Cable",
      description:
        "Cut, arranged and crimped RJ45 connectors to build working LAN cables from scratch.",
      image: "/weekly-images/week11/week11A.jpeg",
    },
    {
      id: 2,
      title: "Restoring Internet Connection",
      description:
        "Fixed the cashier's lost connection at Salvacion Mart by re-crimping its LAN cable.",
      image: "/weekly-images/week9/week9B.jpeg",
    },
    {
      id: 3,
      title: "PC Setup & Networking",
      description:
        "Set up relocated computers and reconnected them to the network at the Casiguran branch.",
      image: "/weekly-images/week5/week5B.jpeg",
    },
    {
      id: 4,
      title: "Data Cabinet Assembly",
      description:
        "Assembled a data cabinet by following its manual to house the network equipment.",
      image: "/weekly-images/week10/week10B.jpeg",
    },
    {
      id: 5,
      title: "Connecting to the Data Cabinet",
      description:
        "Ran and inserted the LAN cables into the data cabinet during the Casiguran installation.",
      image: "/weekly-images/week11/week11C.jpeg",
    },
    {
      id: 6,
      title: "Cable Management",
      description:
        "Arranged the network cables and installed plastic covers to hide and protect exposed wires.",
      image: "/weekly-images/week11/week11B.jpeg",
    },
  ],
}

export const systemUnitWork: WorkTopic = {
  title: "System Unit Troubleshooting & Maintenance",
  slides: [
    {
      id: 1,
      title: "Diagnosing PC Issues",
      description:
        "Checked PC setups to find hardware and software problems and get them running again.",
      image: "/weekly-images/week2/week2A.jpeg",
    },
    {
      id: 2,
      title: "Preventive Maintenance",
      description:
        "Opened up system units at the Legazpi branch for Preventive Maintenance (PMS).",
      image: "/weekly-images/week7/week7B.jpeg",
    },
    {
      id: 3,
      title: "Cleaning & Reassembly",
      description:
        "Cleaned the internal parts and carefully put each system unit back together.",
      image: "/weekly-images/week7/week7C.jpeg",
    },
    {
      id: 4,
      title: "Setting Up After PMS",
      description:
        "Reconnected the units and organized the wiring at each workstation.",
      image: "/weekly-images/week7/week7D.jpeg",
    },
    {
      id: 5,
      title: "Installing Windows",
      description:
        "Installed and set up Windows so the units were ready for everyday use.",
      image: "/weekly-images/week9/week9A.jpeg",
    },
    {
      id: 6,
      title: "Applying a System Fix",
      description:
        "Applied a temporary configuration fix on every unit and laptop after the E-Coop system failure.",
      image: "/weekly-images/week8/week8A.jpeg",
    },
  ],
}
