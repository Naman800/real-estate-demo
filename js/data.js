// Central Database for the Luxury Real Estate Template
const RealEstateData = {
  company: {
    name: "AURA Elite",
    tagline: "Curators of Extraordinary Living",
    founder: {
      name: "Victoria Sterling",
      role: "Founder & Chief Executive Officer",
      bio: "With over two decades of experience in global luxury real estate, Victoria has facilitated over ₹5,000 Crores in elite property transactions. Her vision of combining architectural artistry with bespoke brokerage services redefined the high-end residential landscape.",
      quote: "Luxury is not a price point. It is an elevated state of living, defined by meticulous detail, architectural integrity, and absolute privacy.",
      signature: "Victoria Sterling"
    },
    stats: [
      { label: "Elite Properties Sold", value: "850+" },
      { label: "Transaction Volume", value: "₹6,500 Cr+" },
      { label: "Global Advisers", value: "45+" },
      { label: "Client Satisfaction", value: "99.4%" }
    ],
    timeline: [
      { year: "2012", title: "The Genesis", description: "AURA Elite was founded in a boutique office in South Mumbai with just three advisors." },
      { year: "2015", title: "Going National", description: "Expanded operations into Delhi NCR and Goa, focusing exclusively on ultra-luxury estates." },
      { year: "2018", title: "International Desk", description: "Launched our Middle East and UK advisory desks, connecting global HNIs with premium local projects." },
      { year: "2021", title: "Bespoke Portals", description: "Introduced our private-invite investment syndicate and digital virtual reality showroom." },
      { year: "2024", title: "Green Luxury Directive", description: "Pledged that 100% of our new construction partners must meet premium eco-certified standards." },
      { year: "2026", title: "The Future of Brokerage", description: "Celebrating our position as India's premier luxury real estate advisory with ₹6,500 Cr in transactions." }
    ],
    values: [
      { icon: "shield", title: "Absolute Discretion", description: "We operate with the highest levels of confidentiality, protecting our clients' privacy above all." },
      { icon: "gem", title: "Curated Excellence", description: "We do not list properties; we select them. Every estate in our portfolio is a masterpiece of design." },
      { icon: "award", title: "Bespoke Advisory", description: "Every client relationship is customized, offering tailored investment analysis and legal stewardship." },
      { icon: "compass", title: "Visionary Aesthetics", description: "We believe in spaces that inspire, balancing architectural beauty with structural perfection." }
    ],
    achievements: [
      { award: "Best Luxury Brokerage India", organizer: "International Property Awards", year: "2023 - 2025" },
      { award: "Outstanding Deal of the Decade", organizer: "Real Estate Elite Forum", year: "2024" },
      { award: "Eco-Luxury Advisory of the Year", organizer: "Green Living Syndicate", year: "2025" }
    ]
  },

  categories: [
    {
      id: "luxury-villas",
      name: "Luxury Villas",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
      description: "Palatial detached estates with private landscaped grounds, infinity pools, and custom architectural layouts designed for grand living.",
      features: ["Private Infinity Pools", "Acre+ Landscaped Grounds", "Private Driveways & Security Gateways", "Detached Guest Houses"],
      cta: "Explore Villas"
    },
    {
      id: "premium-apartments",
      name: "Premium Apartments",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      description: "Sophisticated urban residences in premium neighborhoods, offering panoramic views, high ceilings, and access to five-star clubhouses.",
      features: ["Premium Metro Locations", "24/7 Concierge Services", "Double-Height Ceilings", "Smart Home Automation Systems"],
      cta: "Explore Apartments"
    },
    {
      id: "penthouses",
      name: "Penthouses",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      description: "Crown jewels of luxury high-rises. Multi-level penthouses with expansive private sky decks, dedicated elevators, and 360-degree city views.",
      features: ["Private Rooftop Sky Decks", "Dedicated Speed Elevators", "Master Bedrooms with Spa Suites", "Panoramic Glass Walls"],
      cta: "Explore Penthouses"
    },
    {
      id: "commercial-offices",
      name: "Commercial Offices",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      description: "State-of-the-art office spaces in prime business districts. Ergonomic layouts, green building certifications, and high-speed communications.",
      features: ["Grade-A Business Tower Status", "Leed Platinum Certifications", "Flexible Modular Floorplates", "Premium Executive Lounges"],
      cta: "Explore Office Spaces"
    },
    {
      id: "retail-spaces",
      name: "Retail Spaces",
      image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
      description: "High-visibility retail locations in upscale shopping corridors, boasting high footfalls, expansive glass facades, and prestige neighbor brands.",
      features: ["Prestige Shopping Corridors", "Double-Height Glass Facades", "High Footfall Access Points", "Dedicated Loading Bays"],
      cta: "Explore Retail Spaces"
    },
    {
      id: "land-plots",
      name: "Land & Plots",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      description: "Exclusive residential and commercial land parcels in high-growth corridors. Clear titles, excellent connectivity, and high appreciation potential.",
      features: ["Clear & Verified Title Deeds", "Premium Gated Communities", "Scenic Coastal or Mountain Views", "High Investment Appreciation"],
      cta: "Explore Plots"
    },
    {
      id: "investment-properties",
      name: "Investment Properties",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
      description: "Curated real estate opportunities optimized for stable rental yields, long-term capital appreciation, and structured tax benefits.",
      features: ["Pre-leased Blue-chip Tenants", "Assured 7-9% Annual Yields", "Inflation-Linked Rent Escalation", "Professional Asset Management"],
      cta: "Explore Opportunities"
    },
    {
      id: "vacation-homes",
      name: "Vacation Homes",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      description: "Idyllic seasonal retreats in scenic destinations like Goa, Alibaug, and Shimla. Fully serviced estates ready for your quiet weekend escapes.",
      features: ["Fully Serviced & Staffed Estates", "Stunning Waterfront or Hillside Settings", "Bespoke Furnishing & Interior Designs", "Elite Clubhouse Memberships"],
      cta: "Explore Vacation Homes"
    }
  ],

  properties: [
    {
      id: "villa-aurora",
      name: "The Aurora Estate",
      category: "luxury-villas",
      location: "Assagao, North Goa",
      price: 245000000, // ₹24.5 Cr
      formattedPrice: "₹24.5 Cr",
      bedrooms: 6,
      bathrooms: 7,
      area: "8,200 sq.ft.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      features: ["Infinity Pool", "Private Wine Cellar", "Fully Automated Home", "24/7 Armed Security", "Staff Quarters"],
      description: "Nestled in the upscale Assagao valley, The Aurora Estate is a masterwork of Portuguese-contemporary fusion. Features a double-height living room, handcrafted terrazzo flooring, a temperature-controlled infinity pool overlooking the hills, and private organic gardens.",
      roi: "8.2%",
      taxEstimate: "₹2,45,000/yr"
    },
    {
      id: "penthouse-skyline",
      name: "The Skyline Sanctuary",
      category: "penthouses",
      location: "Worli, Mumbai",
      price: 480000000, // ₹48.0 Cr
      formattedPrice: "₹48.0 Cr",
      bedrooms: 5,
      bathrooms: 6,
      area: "6,500 sq.ft.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      features: ["360 Sky Deck", "Private Lift", "Wellness Spa Suite", "Italian Marble Floors", "Home Theater"],
      description: "Occupying the top two floors of Worli's premier skyscraper, this duplex penthouse offers sweeping views of the Arabian Sea. It features a private elevator lobby, a 150-foot glass-railed sky terrace, custom Italian designer cabinetry, and a dedicated steam & massage lounge.",
      roi: "6.8%",
      taxEstimate: "₹4,80,000/yr"
    },
    {
      id: "apartment-veranda",
      name: "The Veranda Residences",
      category: "premium-apartments",
      location: "Lutyens' Delhi",
      price: 320000000, // ₹32.0 Cr
      bedrooms: 4,
      bathrooms: 4,
      area: "4,800 sq.ft.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      formattedPrice: "₹32.0 Cr",
      featured: true,
      features: ["Heritage Neighborhood", "Concierge Service", "High Ceilings", "Modular Kitchen", "Gym Access"],
      description: "A rare opportunity in India's most prestigious zone. This luxury flat combines heritage classical aesthetics with modern luxury features. Complete with private terraces, wrap-around verandas, premium security, and access to an exclusive multi-tiered clubhouse.",
      roi: "7.1%",
      taxEstimate: "₹3,20,000/yr"
    },
    {
      id: "office-vertex",
      name: "The Vertex Corporate Plaza",
      category: "commercial-offices",
      location: "BKC, Mumbai",
      price: 180000000, // ₹18.0 Cr
      formattedPrice: "₹18.0 Cr",
      bedrooms: 0,
      bathrooms: 4,
      area: "5,200 sq.ft.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      features: ["LEED Platinum", "Fiber Internet", "Meeting Rooms", "Executive Lounge", "Car Parking"],
      description: "A premium Grade-A office suite located in the heart of BKC. Outfitted with state-of-the-art glass partitions, dedicated conference halls, double-height executive lounges, and advanced central air filtration systems.",
      roi: "9.5%",
      taxEstimate: "₹2,10,000/yr"
    },
    {
      id: "villa-solara",
      name: "Solara Cliff Manor",
      category: "luxury-villas",
      location: "Alibaug, Maharashtra",
      price: 165000000, // ₹16.5 Cr
      formattedPrice: "₹16.5 Cr",
      bedrooms: 5,
      bathrooms: 6,
      area: "7,100 sq.ft.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      features: ["Sea Facing", "Private Helipad Access", "Zen Garden", "Smart Security", "Infinity Plunge Pool"],
      description: "Perched on a seaside cliff in Alibaug, Solara Manor offers direct private pathway access to the beach. Floor-to-ceiling glass paneling, a massive master pavilion with an open-air bath, custom-carved stone walls, and smart eco-filtration water systems.",
      roi: "8.5%",
      taxEstimate: "₹1,65,000/yr"
    },
    {
      id: "vacation-whispering",
      name: "Whispering Pines Chalet",
      category: "vacation-homes",
      location: "Mashobra, Shimla",
      price: 95000000, // ₹9.5 Cr
      formattedPrice: "₹9.5 Cr",
      bedrooms: 3,
      bathrooms: 4,
      area: "3,500 sq.ft.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      features: ["Mountain Views", "Fireplace", "Fully Furnished", "Heated Floors", "Wrap-around Balcony"],
      description: "Escape to this premium cedarwood chalet high up in the Himalayas. Built with locally sourced stone and premium imported pinewood, it offers underfloor heating, a grand stone fireplace, panoramic valley windows, and full-time caretaker services.",
      roi: "7.8%",
      taxEstimate: "₹95,000/yr"
    }
  ],

  blog: [
    {
      id: 1,
      title: "Luxury Real Estate Trends 2026",
      summary: "Explore how smart home technology, biophilic architecture, and private wellness suites are defining the modern luxury property sector.",
      category: "Market Insights",
      date: "June 15, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      content: `The concept of high-end living is undergoing a profound paradigm shift. As we navigate 2026, the definition of luxury in real estate has migrated away from ostentatious displays of wealth towards thoughtful, functional, and deeply personalized environments.

      Three prominent trends are shaping the top-tier residential sector globally:

      ### 1. The Wellness Sanctuary
      Luxury homeowners are no longer satisfied with simple fitness centers. Today's premium residences feature comprehensive wellness suites. We are seeing a surge in demand for built-in infrared saunas, cryotherapy chambers, and filtered air and water systems that cycle through the home on advanced automated loops.

      ### 2. Biophilic Design & Architecture
      Blending indoor and outdoor boundaries is crucial. Developments are integrating multi-story vertical gardens, natural raw stone finishes, and floor-to-ceiling retractable glass walls that look out onto private, carefully curated micro-forests.

      ### 3. Integrated AI Environments
      The smart home is now an AI-managed ecosystem. Homes are beginning to predict lighting, climate, and security preferences based on resident behavior, ensuring absolute ease of living while reducing environmental impact.`
    },
    {
      id: 2,
      title: "Best Cities for Property Investment",
      summary: "A comprehensive analytical breakdown of regional hubs showing strong capital appreciation and high rental yields in 2026.",
      category: "Investment Advisory",
      date: "June 08, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
      content: `Navigating the real estate market requires an understanding of micro-market dynamics, infrastructure developments, and demographic shifts. 

      In 2026, several regional hubs stand out for their exceptional growth profiles:

      ### 1. Bengaluru (North Corridor)
      With the massive expansion of the Kempegowda International Airport and the surrounding Aerotropolis, North Bengaluru is experiencing a major boom. High-tech infrastructure, premium gated villa communities, and corporate relocations make this a key focus zone.

      ### 2. Pune (East Corridor)
      Areas like Kharadi and Hinjawadi continue to draw tech giants. Pune's pleasant climate, relatively lower capital values compared to Mumbai, and steady rental demand make it an investor favorite.

      ### 3. Goa (Assagao & Siolim)
      Goa has transcended its status as a holiday spot to become a primary residence market for high-income remote executives. Luxury holiday villas yield strong appreciation and high-end short-term rental returns.`
    },
    {
      id: 3,
      title: "Commercial Property Investment Guide",
      summary: "Learn the fundamentals of investing in Grade-A office blocks, pre-leased retail units, and industrial warehouses for stable income flow.",
      category: "Commercial Real Estate",
      date: "May 29, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      content: `While residential real estate offers stability and personal utility, commercial real estate (CRE) remains the gold standard for institutional-grade yields. 

      For investors looking to diversify, CRE offers pre-leased security and predictable cash flow.

      ### Grade-A Office Spaces
      Investing in commercial hubs like BKC in Mumbai or DLF Cyber City in Gurugram presents strong returns. Look for properties pre-leased to blue-chip companies with lock-in periods of 5-9 years.

      ### Pre-Leased Retail Units
      High-street retail spaces in premium shopping districts command high rent escalations. The key is visibility and high consumer footfall.

      ### Real Estate Investment Trusts (REITs)
      For investors looking to enter the commercial space without purchasing physical properties outright, REITs offer fractional ownership with liquidity and regulatory protection.`
    },
    {
      id: 4,
      title: "First-Time Buyer Guide",
      summary: "Demystifying the process of acquiring your first luxury residence, from financial preparation to finding the perfect property.",
      category: "Buying Guide",
      date: "May 20, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
      content: `Acquiring your first high-end property is an exciting milestone, but it requires thorough financial and legal planning.

      ### Step 1: Establish Your Ultimate Budget
      Before beginning your search, factor in additional costs like registry charges, stamp duty, maintenance deposits, and interior designer fees, which can add 10-15% to the base property price.

      ### Step 2: Vet the Developer
      Ensure the developer has a track record of delivering projects on time with the promised quality. Check RERA registrations and verify past project deliveries.

      ### Step 3: Location vs. Size
      A slightly smaller apartment in a prime location often appreciates faster and holds value better than a larger estate in a remote corridor. Prioritize location, connectivity, and neighborhood profile.`
    },
    {
      id: 5,
      title: "Luxury Villa Buying Checklist",
      summary: "The ultimate 10-point checklist for buying a high-end estate to ensure structural integrity, title clarity, and luxury features.",
      category: "Buying Guide",
      date: "May 12, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
      content: `Purchasing a premium villa is vastly different from buying a standard apartment. With individual plots come unique structural and legal considerations. 

      Here is our curated 10-point checklist:

      1. **RERA & Title Verification**: Ensure the land title is clear of any encumbrances and fully registered.
      2. **Access Road Dimensions**: Verify that the estate has wide, legal access roads for high-end vehicles.
      3. **Water Supply Infrastructure**: Check for independent boring permissions and municipal connections.
      4. **Power Backup Load**: Ensure there is a heavy-duty generator or solar grid system installed.
      5. **Surrounding Zone Restrictions**: Confirm that the adjacent land cannot be developed into high-rises.
      6. **Structural Warranty**: Request the structural stability certificate from the developer.
      7. **Security Infrastructure**: Look for high boundary walls, CCTV coverage, and guard cabins.
      8. **Eco-systems**: Check for solar water heating and rainwater harvesting systems.
      9. **Staff Quarters**: Verify that the layout includes comfortable housing for domestic help.
      10. **Maintenance Agreements**: Understand the costs of keeping up the private pool and gardens.`
    },
    {
      id: 6,
      title: "Real Estate Market Outlook",
      summary: "An expert analysis of interest rates, economic shifts, and policy changes affecting property prices this fiscal year.",
      category: "Market Insights",
      date: "May 02, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      content: `The property market in 2026 continues to demonstrate resilience amidst shifting macroeconomic conditions. As central banks stabilize interest rates, institutional capital is flowing back into large-scale developments.

      Key elements driving the market include:

      - **Stable Mortgage Rates**: Steady interest rates have given buyers confidence to commit to long-term property investments.
      - **Infrastructure-Led Appreciation**: New transit corridors, expressways, and airport projects are creating new high-value micro-markets.
      - **Rising Demand for Larger Spaces**: The demand for larger 4-5 BHK configurations continues to outpace smaller apartments.`
    },
    {
      id: 7,
      title: "Rental Yield Strategies",
      summary: "How to maximize rental yields on your real estate assets through high-quality furnishing, corporate leasing, and short-term rentals.",
      category: "Investment Advisory",
      date: "April 25, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      content: `Investing in real estate is only half the battle; generating consistent cash flow is where the real returns lie.

      ### Corporate Leasing
      Leasing your property to corporate executives or multi-national corporations offers high rental security, longer lease terms, and timely payments.

      ### Professional Property Management
      Hiring a property manager ensures the estate is maintained to high standards, minimizing vacancies and securing premium tenants.

      ### High-End Furnishing
      Investing in quality interiors can increase rental yields by 20-30%. Modern kitchens, premium fittings, and tasteful furnishings pay off over time.`
    },
    {
      id: 8,
      title: "Property Tax Basics",
      summary: "A simplified guide to property tax structures, exemptions, capital gains, and how to optimize your real estate tax liability.",
      category: "Tax & Legal",
      date: "April 18, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      content: `Understanding the tax implications of real estate transactions is essential for protecting your returns.

      ### Capital Gains Tax
      Selling a property within 2 years of purchase incurs Short-Term Capital Gains (STCG) tax. Holding for more than 2 years qualifies for Long-Term Capital Gains (LTCG) tax, which offers indexation benefits.

      ### Tax Exemptions
      Section 54 of the Income Tax Act allows you to save on LTCG tax by investing the gains into another residential property.

      ### Municipal Property Taxes
      Annual property taxes vary by city and neighborhood. Paying taxes on time prevents penalties and keeps your property records clear.`
    },
    {
      id: 9,
      title: "Smart Home Trends",
      summary: "From smart security locks to automated voice assistants and green energy integration, see what is trending in home automation.",
      category: "Lifestyle & Design",
      date: "April 09, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      content: `Smart home technology has evolved from a novel luxury into a fundamental aspect of modern residential design.

      ### Biometric Security Systems
      Modern estates are replacing keys with facial recognition systems and smart locks that integrate with home security networks.

      ### Automated Climate Systems
      Smart thermostats adjust temperatures dynamically based on occupancy patterns and time of day, optimizing comfort and energy use.

      ### Integrated Entertainment Centers
      Seamlessly integrated audio, video, and ambient lighting systems create immersive home theater and lounge environments.`
    },
    {
      id: 10,
      title: "Interior Design Trends",
      summary: "Modern luxury is defined by organic textures, warm minimalist aesthetics, and custom statement furniture pieces.",
      category: "Lifestyle & Design",
      date: "April 02, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      content: `Interior design in 2026 embraces warm minimalism, organic textures, and a connection to nature.

      ### Warm Minimalism
      Moving away from cold, industrial styles, designers are embracing warm neutrals, soft cream tones, and textured plasters.

      ### Natural Materials
      Travertine, raw oak, and brushed brass are taking center stage, adding warmth and visual interest to luxury interiors.

      ### Curved Silhouettes
      From rounded sofas to arched doorways, curved shapes create a sense of flow and comfort in modern homes.`
    },
    {
      id: 11,
      title: "Real Estate Investment Mistakes",
      summary: "Avoid these common investment traps like ignoring location development, miscalculating hidden costs, and rushing due diligence.",
      category: "Investment Advisory",
      date: "March 24, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
      content: `Even seasoned investors can make mistakes in the real estate market. Recognizing these pitfalls is key to safeguarding your investments.

      ### 1. Neglecting Due Diligence
      Skipping title checks or developer verification can lead to legal issues. Always consult with a qualified real estate attorney.

      ### 2. Overestimating Rental Yields
      Do not base your investment decisions on idealized rental estimates. Analyze actual market data and factor in occupancy rates and maintenance costs.

      ### 3. Ignoring Future Developments
      A quiet neighborhood today could become a busy construction zone tomorrow. Check local zoning laws and municipal plans before committing.`
    },
    {
      id: 12,
      title: "Wealth Building Through Property",
      summary: "How to use real estate leverage, refinancing, and portfolio diversification to build multi-generational wealth.",
      category: "Investment Advisory",
      date: "March 15, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
      content: `Real estate remains one of the most reliable asset classes for building and preserving long-term wealth.

      ### The Power of Leverage
      By using bank financing to purchase properties, you can control large assets with a fraction of the capital, multiplying your returns as properties appreciate.

      ### Refinancing & Equity
      As your property appreciates and your loan balance decreases, you can refinance to access equity for further real estate acquisitions.

      ### Diversifying Across Sectors
      A balanced real estate portfolio includes a mix of residential, commercial, and hospitality assets to hedge against market shifts.`
    }
  ],

  careers: {
    culture: "At AURA Elite, we believe that exceptional properties require exceptional people. We foster an environment of collaboration, continuous growth, and high standards. Our team members enjoy the autonomy to shape their careers and the support to achieve their full potential.",
    benefits: [
      "Competitive Base Compensation + Uncapped Commission Structures",
      "Comprehensive Health & Wellness Coverage for Families",
      "Regular Training Seminars and Professional Mentorship Programs",
      "Access to Elite Global Luxury Real Estate Events",
      "Modern Office Environments with Flex-time Options"
    ],
    jobs: [
      {
        id: "job-1",
        title: "Senior Luxury Property Advisor",
        location: "Mumbai Office (Worli)",
        department: "Residential Sales",
        type: "Full-Time",
        description: "We are seeking a seasoned advisor with a proven track record of handling high-value transactions. You will manage high-net-worth client relationships, negotiate deals, and present premium properties.",
        requirements: [
          "5+ years of experience in luxury real estate or high-end luxury sales.",
          "Exceptional communication, presentation, and negotiation skills.",
          "Strong network of HNI and ultra-HNI clients."
        ]
      },
      {
        id: "job-2",
        title: "Commercial Asset Consultant",
        location: "Delhi NCR (Gurugram)",
        department: "Commercial Division",
        type: "Full-Time",
        description: "Help corporate clients and institutional investors identify premium office, retail, and industrial spaces. Build relationships with developers and manage lease negotiations.",
        requirements: [
          "3+ years of experience in commercial leasing or transaction advisory.",
          "Deep understanding of corporate lease agreements and yield calculations.",
          "Excellent analytical and project evaluation skills."
        ]
      },
      {
        id: "job-3",
        title: "Client Relations Manager",
        location: "Assagao, Goa",
        department: "Customer Experience",
        type: "Full-Time",
        description: "Manage client relations and onboarding for our luxury villa division. You will oversee custom requests, concierge coordination, and ensure client satisfaction.",
        requirements: [
          "Experience in luxury hospitality, guest relations, or premium concierge services.",
          "Strong organizational skills and ability to resolve client queries.",
          "Warm, professional presentation and interpersonal skills."
        ]
      }
    ]
  },

  partners: {
    banking: [
      { name: "HDFC Premium Banking", logoText: "HDFC BANK" },
      { name: "ICICI Wealth Management", logoText: "ICICI Bank" },
      { name: "Kotak Mahindra Private", logoText: "kotak" },
      { name: "Axis Burgundy", logoText: "AXIS BANK" }
    ],
    legal: [
      { name: "Lex Juris Associates", description: "Elite Title Verification & Registration Specialists" },
      { name: "Veritas Partners", description: "Real Estate Regulatory Authority (RERA) Compliance Specialists" }
    ],
    construction: [
      { name: "Prestige Builders & Co.", logoText: "Prestige" },
      { name: "Oberoi Realty Group", logoText: "OBEROI REALTY" },
      { name: "DLF Luxury Homes", logoText: "DLF" },
      { name: "Lodha Group Premium", logoText: "LODHA" }
    ]
  },

  team: [
    {
      name: "Victoria Sterling",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80"
    },
    {
      name: "Alexander Mercer",
      role: "Managing Partner - Mumbai",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80"
    },
    {
      name: "Natasha Roy",
      role: "Director of Luxury Advisory",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80"
    },
    {
      name: "Rohan Mehra",
      role: "Head of Commercial Assets",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80"
    }
  ]
};
