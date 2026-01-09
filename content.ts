import { Service, Project, Testimonial, ProcessStep, Advantage } from './types';

// Centralized Image Store for Consistency
// Optimized with auto=format for better performance (WebP/AVIF support)
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80&auto=format&fit=crop",
  processHero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80&auto=format&fit=crop",
  contactHero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80&auto=format&fit=crop",
  aboutHero: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80&auto=format&fit=crop",
  services: {
    residential: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80&auto=format",
    kitchen: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80&auto=format",
    bedroom: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80&auto=format",
    living: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format",
    office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format",
    lighting: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&auto=format",
    turnkey: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80&auto=format",
    render: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80&auto=format",
  }
};

export const COMPANY_INFO = {
  name: "AuraSpace Interiors",
  tagline: "Transforming Spaces into Timeless Experiences",
  phone: "+91 98765 43210",
  email: "contact@auraspaceinteriors.com",
  address: "Plot No. 45, Jubilee Enclave, Hitech City, Hyderabad - 500081, Telangana, India",
  hours: "Mon-Sat: 10:00 AM - 7:00 PM",
  founded: "2018",
  projectsCompleted: "250+",
  experience: "7+"
};

export const SERVICES: Service[] = [
  {
    id: "residential",
    title: "Residential Interior Design",
    shortDescription: "Bespoke living environments tailored to your lifestyle, blending comfort with sophisticated aesthetics.",
    fullDescription: "Our comprehensive residential design service transforms apartments, villas, and independent homes into personalized sanctuaries. We begin by understanding your daily rituals and aesthetic preferences to create layouts that flow naturally.",
    features: ["Space Planning & Layout", "Custom Furniture Design", "Soft Furnishings & Decor", "Art & Accessory Curation"],
    benefits: "A cohesive, harmoniously designed home that elevates your everyday living experience.",
    imageAlt: "Modern residential interior design",
    image: IMAGES.services.residential
  },
  {
    id: "kitchen",
    title: "Modular Kitchen Design",
    shortDescription: "Contemporary, ergonomic culinary spaces designed for the modern Indian home chef.",
    fullDescription: "We design kitchens that are the heart of the home, balancing high-performance functionality with stunning visual appeal. Our modular solutions prioritize ergonomics, maximizing storage through intelligent mechanisms.",
    features: ["Ergonomic Work Triangle", "Smart Storage Solutions", "Premium Finishes & Hardware", "Appliance Integration"],
    benefits: "A chef-grade kitchen that makes cooking a joy while remaining easy to maintain.",
    imageAlt: "Contemporary modular kitchen with island",
    image: IMAGES.services.kitchen
  },
  {
    id: "bedroom",
    title: "Bedroom & Wardrobe Design",
    shortDescription: "Serene retreats featuring custom millwork and optimized storage solutions.",
    fullDescription: "Your bedroom should be a sanctuary of rest. We design tranquil spaces with calming color palettes and acoustic considerations. Our wardrobe designs range from walk-in closets to space-saving sliding units.",
    features: ["Walk-in Closets", "Custom Headboards", "Mood Lighting", "Acoustic Comfort"],
    benefits: "A clutter-free, restful environment that promotes relaxation and efficient organization.",
    imageAlt: "Luxury master bedroom with custom wardrobe",
    image: IMAGES.services.bedroom
  },
  {
    id: "living",
    title: "Living Room Interiors",
    shortDescription: "Elegant entertainment spaces designed for hosting and family bonding.",
    fullDescription: "The living room is where life happens. We design versatile spaces that transition effortlessly from formal entertaining areas to cozy family lounges. Our approach involves strategic seating arrangements and focal point creation.",
    features: ["Entertainment Units", "Statement Furniture", "Conversation Zones", "Layered Lighting Schemes"],
    benefits: "A stunning reception area that impresses guests while serving as a comfortable family hub.",
    imageAlt: "Elegant modern living room design",
    image: IMAGES.services.living
  },
  {
    id: "commercial",
    title: "Office & Commercial Interiors",
    shortDescription: "Productive workspaces and engaging retail environments that embody your brand identity.",
    fullDescription: "We create commercial spaces that drive productivity and leave a lasting impression on clients. For offices, we focus on ergonomic workflows, collaborative zones, and acoustic privacy.",
    features: ["Brand Integration", "Ergonomic Workstations", "Reception & Boardrooms", "Retail Display Strategy"],
    benefits: "A professional environment that boosts employee morale and enhances brand perception.",
    imageAlt: "Modern commercial office interior",
    image: IMAGES.services.office
  },
  {
    id: "lighting",
    title: "False Ceiling & Lighting Design",
    shortDescription: "Architectural lighting solutions that define mood and enhance spatial perception.",
    fullDescription: "Lighting is the jewelry of an interior. Our false ceiling designs conceal services while providing a canvas for architectural lighting. We utilize a mix of ambient, task, and accent lighting.",
    features: ["Cove & Recessed Lighting", "Decorative Chandeliers", "Smart Lighting Control", "Gypsum & POP Designs"],
    benefits: "A dramatically enhanced atmosphere that can change instantly to suit the time of day or activity.",
    imageAlt: "Contemporary false ceiling with designer lighting",
    image: IMAGES.services.lighting
  },
  {
    id: "turnkey",
    title: "Turnkey Interior Solutions",
    shortDescription: "End-to-end design and build services for a stress-free transformation.",
    fullDescription: "Our turnkey service takes full responsibility for your project from concept to handover. We manage the entire supply chain, coordinate with skilled contractors, and oversee quality control.",
    features: ["Project Management", "Vendor Coordination", "Quality Control", "Budget Management"],
    benefits: "A seamless, hassle-free experience with guaranteed timelines and quality standards.",
    imageAlt: "Complete home interior transformation",
    image: IMAGES.services.turnkey
  },
  {
    id: "3d",
    title: "3D Design & Space Planning",
    shortDescription: "Photo-realistic visualizations that help you see the future of your space.",
    fullDescription: "Visualize your dream space before a single brick is laid. We provide detailed 2D layouts for spatial optimization and high-fidelity 3D renderings that show textures, lighting, and colors.",
    features: ["2D Furniture Layouts", "3D Photo-realistic Renders", "Virtual Walkthroughs", "Material Boards"],
    benefits: "Complete clarity and confidence in the design direction before execution begins.",
    imageAlt: "3D interior design visualization",
    image: IMAGES.services.render
  }
];

export const PROJECTS: Project[] = [
  {
    id: "villa-jubilee",
    title: "The Jubilee Hills Residence",
    type: "Luxury Villa",
    location: "Jubilee Hills, Hyderabad",
    description: "A 4,500 sq. ft. modern luxury villa blending Italian marble with warm teak wood accents.",
    challenge: "The client requested a minimalist aesthetic that still felt warm and welcoming for a large multi-generational family.",
    solution: "We utilized a neutral color palette enriched with textures rather than patterns. Large windows were treated with sheer automated drapery to maximize natural light.",
    outcome: "A timeless, sophisticated home that feels expansive yet intimate.",
    imageAlt: "Luxury Villa Living Room",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format"
    ]
  },
  {
    id: "apt-hitech",
    title: "Skyline Heights Apartment",
    type: "3BHK Apartment",
    location: "Hitech City, Hyderabad",
    description: "A contemporary high-rise apartment designed for a young tech professional couple.",
    challenge: "Maximizing storage in a compact 1,800 sq. ft. layout without cluttering the visual space.",
    solution: "We integrated hidden storage within wall paneling and utilized multi-functional furniture. The study area was seamlessly integrated into the living space with glass partitions.",
    outcome: "A smart, efficient home that feels significantly larger than its footprint.",
    imageAlt: "Modern Apartment Interiors",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1200&q=80&auto=format"
    ]
  },
  {
    id: "office-financial",
    title: "TechSpace Corporate Office",
    type: "Corporate Office",
    location: "Financial District, Hyderabad",
    description: "A 10,000 sq. ft. collaborative workspace for a growing fintech startup.",
    challenge: "Creating distinct zones for focused work and collaboration within an open floor plan while managing acoustics.",
    solution: "We used acoustic baffles in the ceiling and strategic placement of planter boxes to create natural sound barriers. 'Phone booth' pods were installed for private calls.",
    outcome: "A vibrant, energetic workspace that has reportedly improved team productivity by 20%.",
    imageAlt: "Corporate Office Design",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80&auto=format"
    ]
  },
  {
    id: "villa-gachibowli",
    title: "Serenity Villa",
    type: "Independent House",
    location: "Gachibowli, Hyderabad",
    description: "A fusion of traditional Indian elements with modern contemporary design.",
    challenge: "Integrating the client's collection of antique art and furniture into a modern architectural shell.",
    solution: "We created niche walls with focal lighting to display antiques, using them as anchors for the modern furniture arrangements.",
    outcome: "A culturally rich home that honors heritage while offering modern comforts.",
    imageAlt: "Modern-Traditional Fusion Villa",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80&auto=format"
    ]
  },
  {
    id: "kitchen-banjara",
    title: "The Noir Kitchen",
    type: "Modular Kitchen Renovation",
    location: "Banjara Hills, Hyderabad",
    description: "A bold, all-black matte kitchen for a client who loves to entertain.",
    challenge: "Using dark colors without making the relatively small kitchen feel claustrophobic.",
    solution: "We balanced the matte black cabinetry with a white quartz countertop and reflective backsplash. Under-cabinet lighting ensures the workspace is bright.",
    outcome: "A dramatic, statement kitchen that is the conversation starter of the home.",
    imageAlt: "Black Modular Kitchen",
    image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format"
    ]
  },
  {
    id: "retail-secunderabad",
    title: "Luxe Boutique",
    type: "Retail Showroom",
    location: "Secunderabad",
    description: "A high-end ethnic wear boutique requiring a luxurious backdrop for expensive garments.",
    challenge: "Lighting the merchandise accurately while creating a moody, premium ambiance.",
    solution: "We used high-CRI track lighting for the garments and softer ambient chandeliers for the walkways. Gold metal racks added a touch of opulence.",
    outcome: "A retail experience that elevates the perceived value of the merchandise.",
    imageAlt: "Luxury Boutique Interior",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80&auto=format",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80&auto=format",
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=1200&q=80&auto=format"
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation & Discovery",
    description: "We meet to understand your vision, lifestyle, functional needs, and budget. We assess the site and discuss initial ideas.",
    images: [
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80&auto=format", // Design Meeting / Architects
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&q=80&auto=format"  // Blueprints/Plans on table
    ]
  },
  {
    number: "02",
    title: "Concept & Design",
    description: "We create layout options and mood boards. Once a direction is chosen, we develop detailed 3D renders so you can visualize the result.",
    images: [
      "https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80&auto=format", // Material Samples
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format"  // Rendering/Sketch style
    ]
  },
  {
    number: "03",
    title: "Refinement & Approval",
    description: "We fine-tune the designs based on your feedback, finalizing materials, finishes, and hardware selections.",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80&auto=format", // Fabric/Texture
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format"  // Interior detail
    ]
  },
  {
    number: "04",
    title: "Procurement & Fabrication",
    description: "Our factory begins manufacturing modular components while our procurement team sources tiles, lights, and loose furniture.",
    images: [
      "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=800&q=80&auto=format", // Carpentry/Workshop
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80&auto=format"  // Paint/Materials
    ]
  },
  {
    number: "05",
    title: "Execution & Management",
    description: "Our on-site team manages civil work, installation, and assembly, ensuring strict adherence to the design drawings.",
    images: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80&auto=format", // Construction Site
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80&auto=format"  // Worker / Installation / Tools
    ]
  },
  {
    number: "06",
    title: "Quality Check & Handover",
    description: "A rigorous 50-point quality check ensures perfection. We then hand over your keys along with warranty documentation.",
    images: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80&auto=format", // Keys
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80&auto=format"  // Finished Room
    ]
  },
  {
    number: "07",
    title: "Post-Project Support",
    description: "Our relationship doesn't end at handover. We provide warranties, maintenance guides, and ongoing support for your peace of mind.",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format", // Living room / Modern Interior
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80&auto=format"  // Happy space
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Reddy",
    projectType: "4BHK Villa Renovation",
    location: "Jubilee Hills",
    date: "November 2023",
    text: "AuraSpace completely transformed our villa. We were worried about managing a renovation while living abroad, but their turnkey service was impeccable.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80&auto=format"
  },
  {
    id: "t2",
    name: "Priya & Amit Sharma",
    projectType: "3BHK Apartment Interiors",
    location: "Hitech City",
    date: "January 2024",
    text: "We wanted a home that felt minimalist but not cold. The design team nailed the brief perfectly. The custom wardrobe solutions they designed gave us 30% more storage.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80&auto=format"
  },
  {
    id: "t3",
    name: "Vikram Mehta",
    projectType: "Corporate Office Design",
    location: "Gachibowli",
    date: "August 2023",
    text: "Professionalism at its best. AuraSpace delivered our office project 10 days ahead of schedule. Their understanding of ergonomic workflows is unmatched.",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80&auto=format"
  },
  {
    id: "t4",
    name: "Dr. Sunita Rao",
    projectType: "Clinic & Private Residence",
    location: "Banjara Hills",
    date: "March 2023",
    text: "I hired them for both my clinic and my home. The ability to switch design languages from sterile and professional to cozy and warm is commendable.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format"
  },
  {
    id: "t5",
    name: "Karthik Nair",
    projectType: "2BHK Smart Home",
    location: "Kondapur",
    date: "December 2023",
    text: "I was on a strict budget and timeline. AuraSpace didn't just respect that; they optimized it. They suggested materials that looked premium but were cost-effective.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format"
  },
  {
    id: "t6",
    name: "Sneha Gupta",
    projectType: "Living Room Makeover",
    location: "Begumpet",
    date: "February 2024",
    text: "I only wanted to redo my living room, and many big firms refused such a small project. AuraSpace treated it with as much importance as a full villa.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80&auto=format"
  }
];

export const ADVANTAGES: Advantage[] = [
  {
    title: "Transparency First",
    description: "No hidden costs. We provide a detailed Bill of Quantities (BOQ) upfront so you know exactly where every rupee is going."
  },
  {
    title: "Factory-Finish Quality",
    description: "Our modular furniture is manufactured in state-of-the-art facilities using German machinery for a precision finish."
  },
  {
    title: "45-Day Delivery Guarantee",
    description: "For modular interiors, we commit to a 45-day installation timeline post-design approval, with penalty clauses for delays."
  },
  {
    title: "Design-Led Approach",
    description: "We are designers first. We prioritize aesthetics and functionality over simply selling products, ensuring a bespoke outcome."
  },
  {
    title: "10-Year Warranty",
    description: "We stand by our quality. All plywood and hardware come with a comprehensive manufacturer warranty of up to 10 years."
  },
  {
    title: "Dedicated Project Manager",
    description: "You get a single point of contact who coordinates design, factory, and site teams, saving you from the hassle of coordination."
  }
];

export { IMAGES };