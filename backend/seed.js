require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");

const User = require("./models/user");
const Category = require("./models/category");
const Product = require("./models/product");
const Information = require("./models/information");
const Banner = require("./models/banner");
const Coupon = require("./models/coupon");
const SiteSetting = require("./models/settings");
const VideoReview = require("./models/videoreview");
const Journal = require("./models/blog");

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log("🌿 Seeding Spirit of Arabian database...\n");

    // 1. Admin User
    let admin = await User.findOne({ email: "admin@spiritofarabian.com" });
    if (!admin) {
      admin = await User.create({
        name: "Grand Master Perfumer",
        email: "admin@spiritofarabian.com",
        password: "Admin@2026Password",
        phone: "+91 98765 43210",
        role: "superadmin",
      });
      console.log("✅ Superadmin created: admin@spiritofarabian.com / Admin@2026Password");
    }

    // 2. Categories
    const categoriesData = [
      {
        name: "Pure Royal Ouds",
        slug: "pure-royal-ouds",
        description: "Aged wild agarwood oils distilled from Assam, Cambodia, and Kalimantan.",
        bannerImage: "/images/oud-banner.jpg",
        icon: "Sparkles",
        orderIndex: 1,
      },
      {
        name: "Floral & Taif Roses",
        slug: "floral-taif-roses",
        description: "Hand-picked highland mountain roses distilled in copper stills.",
        bannerImage: "/images/rose-banner.jpg",
        icon: "Flower2",
        orderIndex: 2,
      },
      {
        name: "Amber & Imperial Musks",
        slug: "amber-imperial-musks",
        description: "Velvety warm resins, precious ambergris accords, and white silk musks.",
        bannerImage: "/images/amber-banner.jpg",
        icon: "Flame",
        orderIndex: 3,
      },
      {
        name: "Heirloom Gift Vaults",
        slug: "heirloom-gift-vaults",
        description: "Curated multi-bottle pairings in handcrafted velvet caskets.",
        bannerImage: "/images/vault-box.jpg",
        icon: "Gift",
        orderIndex: 4,
      },
    ];

    const savedCats = {};
    for (const c of categoriesData) {
      let cat = await Category.findOne({ slug: c.slug });
      if (!cat) {
        cat = await Category.create(c);
      }
      savedCats[c.slug] = cat._id;
    }
    console.log("✅ Categories seeded");

    // 3. Products
    const productsData = [
      {
        name: "Oud Impérial 25-Year",
        slug: "oud-imperial-25-year",
        arabicName: "عود ملكي معتق ٢૫ عام",
        tagline: "Wild-harvested ancient Koh Kong agarwood.",
        description: "Distilled from ancient trees in Koh Kong province, releasing smokey leather, wild honey, and dark resin. 0% alcohol with unmatched 18+ hour sillage.",
        category: savedCats["pure-royal-ouds"],
        productType: "single_attar",
        fragrance: {
          family: "Oud",
          gender: "Unisex",
          intensity: "Extrait de Parfum",
          longevity: "18+ Hours",
          sillage: "Enormous",
          origin: "Cambodia / Dubai",
        },
        notes: {
          top: ["Golden Saffron", "Smoked Bergamot"],
          heart: ["Aged Leather", "Cistus Labdanum"],
          base: ["Wild Cambodian Oud", "Black Amber"],
        },
        variants: [
          { size: 3, unit: "ml", label: "3ml Pocket Flacon", price: 1499, isDefault: false },
          { size: 6, unit: "ml", label: "6ml Royal Bottle", price: 2799, isDefault: true },
          { size: 12, unit: "ml", label: "12ml Crystal Decanter", price: 4999, isDefault: false },
        ],
        images: [{ url: "/images/cambodian-oud.jpg", alt: "Oud Impérial", isPrimary: true }],
        tags: ["oud", "aged", "bestseller", "royal"],
        badge: "Grand Reserve",
        isFeatured: true,
        isBestSeller: true,
      },
      {
        name: "Taif Rose Extrait",
        slug: "taif-rose-extrait",
        arabicName: "خلاصة ورد الطائف الملكي",
        tagline: "40,000 handpicked mountain roses per tola.",
        description: "Harvested at dawn on the mountain peaks of Taif, releasing a crystalline, luminous dewy rose with honeyed undertones.",
        category: savedCats["floral-taif-roses"],
        productType: "single_attar",
        fragrance: {
          family: "Floral",
          gender: "Unisex",
          intensity: "Strong",
          longevity: "14+ Hours",
          sillage: "Strong",
          origin: "Taif, Saudi Arabia",
        },
        notes: {
          top: ["Morning Dew", "Green Rose Leaves"],
          heart: ["Pure Taif Rose Petals", "Damask Blossom"],
          base: ["White Musk", "Mysore Sandalwood"],
        },
        variants: [
          { size: 3, unit: "ml", label: "3ml Pocket Flacon", price: 1199, isDefault: false },
          { size: 6, unit: "ml", label: "6ml Royal Bottle", price: 1999, isDefault: true },
          { size: 12, unit: "ml", label: "12ml Crystal Decanter", price: 3599, isDefault: false },
        ],
        images: [{ url: "/images/taif-rose.jpg", alt: "Taif Rose", isPrimary: true }],
        tags: ["floral", "rose", "fresh"],
        badge: "Highland Harvest",
        isFeatured: true,
        isNewArrival: true,
      },
      {
        name: "Royal Ambergris & Silk Musk",
        slug: "royal-ambergris-silk-musk",
        arabicName: "عنبر ملكي ومسك الحرير",
        tagline: "Warm golden resin fused with skin-caress musk.",
        description: "An intimate aura of creamy Mysore sandalwood, sun-warmed Baltic amber, and clean white silk musk.",
        category: savedCats["amber-imperial-musks"],
        productType: "single_attar",
        fragrance: {
          family: "Amber",
          gender: "Unisex",
          intensity: "Moderate",
          longevity: "16+ Hours",
          origin: "Dubai",
        },
        notes: {
          top: ["Cardamom", "Vanilla Pod"],
          heart: ["Golden Amber Resin", "Benzoin"],
          base: ["Cashmere Musk", "Mysore Sandalwood"],
        },
        variants: [
          { size: 6, unit: "ml", label: "6ml Royal Bottle", price: 2199, isDefault: true },
          { size: 12, unit: "ml", label: "12ml Crystal Decanter", price: 3899, isDefault: false },
        ],
        images: [{ url: "/images/amber-musk.jpg", alt: "Amber Musk", isPrimary: true }],
        tags: ["amber", "musk", "creamy"],
        isFeatured: true,
      },
    ];

    const savedProducts = {};
    for (const p of productsData) {
      let prod = await Product.findOne({ slug: p.slug });
      if (!prod) {
        prod = await Product.create(p);
      }
      savedProducts[p.slug] = prod._id;
    }

    // 4. Gift Box Combo
    let combo = await Product.findOne({ slug: "royal-vault-duo-casket" });
    if (!combo) {
      await Product.create({
        name: "The Royal Vault Duo Casket",
        slug: "royal-vault-duo-casket",
        tagline: "Handcrafted Velvet Casket pairing Aged Oud & Taif Rose.",
        description: "Presented in an heirloom velvet-lined wooden vault with 24k gold leaf latch. Includes Oud Impérial (6ml) and Taif Rose Extrait (6ml) with crystal glass application wands.",
        category: savedCats["heirloom-gift-vaults"],
        productType: "gift_box",
        badge: "Save 25%",
        bundle: {
          isCustomizable: false,
          maxItems: 2,
          includedProducts: [
            { productId: savedProducts["oud-imperial-25-year"], quantity: 1 },
            { productId: savedProducts["taif-rose-extrait"], quantity: 1 },
          ],
        },
        variants: [
          { size: 12, unit: "ml", label: "Duo Set (2 × 6ml)", price: 3599, compareAtPrice: 4798, isDefault: true },
        ],
        images: [{ url: "/images/vault-box.jpg", isPrimary: true }],
        tags: ["gift_box", "combo", "vault"],
        isFeatured: true,
      });
    }
    console.log("✅ Products & Combos seeded");

    // 5. Dynamic Policies
    const policies = [
      {
        policy_type: "shipping",
        title: "Shipping & Royal Delivery Charter",
        path: "/shipping-policy",
        subtitle: "Complimentary climate-controlled worldwide delivery on orders above ₹1,500.",
        highlights: [
          { icon: "Truck", title: "Insured Air Courier", description: "BlueDart express air dispatch within 24 hours." },
          { icon: "ShieldCheck", title: "Tamper-Proof Flacon Vault", description: "Vacuum sealed in velvet casing." },
          { icon: "Clock", title: "2–4 Day Transit", description: "Expedited door-to-door delivery across India & UAE." },
        ],
        sections: [
          { heading: "Domestic Express Dispatch", content: "All domestic orders are packed under climate control and dispatched via BlueDart Air within 24 hours of confirmation." },
          { heading: "Temperature-Controlled Transit", content: "Because 100% pure attars contain 0% alcohol and volatile naturals, bottles are cushioned inside thermal insulation." },
          { heading: "Complimentary Thresholds", content: "Orders of ₹1,500 and above receive free expedited shipping." },
        ],
      },
      {
        policy_type: "return",
        title: "Return & Exchange Policy",
        path: "/return-policy",
        subtitle: "Hassle-free 7-day return window with complimentary discovery samples.",
        highlights: [
          { icon: "RotateCcw", title: "7-Day Easy Returns", description: "Test the 3ml sample before unsealing the main flacon." },
          { icon: "ShieldCheck", title: "100% Money Back", description: "Instant refund upon inspection." },
        ],
        sections: [
          { heading: "The Discovery Guarantee", content: "Every 12ml order arrives with a complimentary 3ml discovery sample. Test the sample first. If the sillage does not suit your aura, return the unsealed 12ml box for a 100% refund." },
        ],
      },
      {
        policy_type: "privacy",
        title: "Patron Privacy & Cookie Charter",
        path: "/privacy-policy",
        subtitle: "Complete transparency regarding personal data, advertising cookies, and security.",
        highlights: [
          { icon: "Lock", title: "256-Bit SSL", description: "All client transactions and correspondence are safeguarded." },
          { icon: "ShieldCheck", title: "Zero Data Sale", description: "We never monetize or sell personal identifiers or perfume consultations." },
          { icon: "Sparkles", title: "GDPR & AdSense Compliant", description: "Compliant with Google advertising standards and privacy frameworks." },
        ],
        sections: [
          { heading: "1. Scope and Commitment", content: "SPIRIT OF ARABIAN values the sacred privacy of our patrons and online visitors. This Privacy Policy outlines how we collect, process, safeguard, and utilize personal data when you explore our boutique website, consult our fragrance concierge, purchase hand-blended attar extraits, or interact with our editorial journal." },
          { heading: "2. Information We Collect", content: "We collect direct patron information (full name, shipping address, telephone, email), transactional order references processed via PCI-DSS gateways, and log file technical diagnostics (IP addresses, browser types, timestamps) for site optimization and security." },
          { heading: "3. Google AdSense, Cookies & Web Beacons", content: "Our website may partner with third-party advertising networks, specifically Google AdSense, to serve non-intrusive, relevant advertisements across our educational content. Google, as a third-party vendor, uses cookies (including the DoubleClick DART cookie) to serve ads to our users based on their visits to our site and other sites across the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or the Network Advertising Initiative (https://optout.networkadvertising.org)." },
          { heading: "4. Children's Privacy (COPPA)", content: "We do not knowingly solicit or collect personally identifiable information from children under 16 years of age. Any records identified as belonging to minors will be expunged promptly upon notification." },
          { heading: "5. Patron Rights & Contact", content: "Patrons retain the right to access, rectify, or request erasure of personal data under GDPR and relevant global frameworks by contacting concierge@spiritofarabian.com." },
        ],
      },
      {
        policy_type: "terms",
        title: "Terms & Conditions of Service",
        path: "/terms-of-service",
        subtitle: "The legal covenant governing patronage, intellectual property, and artisanal offerings.",
        highlights: [
          { icon: "FileText", title: "Artisanal Stewardship", description: "100% alcohol-free certified natural and organic aromatic essences." },
          { icon: "ShieldCheck", title: "Protected IP", description: "All formulations, bottle designs, photography, and literature are copyrighted." },
          { icon: "Sparkles", title: "Fair Patron Covenant", description: "Transparent order fulfillment, secure transactions, and ethical service." },
        ],
        sections: [
          { heading: "1. Acceptance of Covenant", content: "By accessing SPIRIT OF ARABIAN, browsing our collections, utilizing our Scent Diagnostic Quiz, or placing an order, you agree to be bound by these Terms & Conditions and all applicable statutory regulations." },
          { heading: "2. Purity & Natural Variations", content: "All attars are certified 0% alcohol, cruelty-free, and formulated exclusively with high-grade natural and organic aromatic essences. Minor batch variances in hue or initial maturation are natural hallmarks of authentic artisan perfumery." },
          { heading: "3. Intellectual Property Rights", content: "All trademarks, bottle designs, fragrance names, visual photography, video reviews, and journal essays are protected under intellectual property statutes." },
          { heading: "4. Limitation of Liability & Law", content: "SPIRIT OF ARABIAN liability is limited strictly to the purchase price of the product. Governed in accordance with the substantive laws of India and UAE." },
        ],
      },
      {
        policy_type: "refund",
        title: "Refund & Satisfaction Guarantee",
        path: "/refund-policy",
        subtitle: "Clear, swift, and transparent reimbursement within 3–5 business days.",
        highlights: [
          { icon: "ShieldCheck", title: "3–5 Business Days", description: "Instant initiation upon quality inspection at our atelier." },
          { icon: "RotateCcw", title: "Direct Source Credit", description: "Reimbursed directly to your original UPI, Credit Card, or Bank account." },
          { icon: "Sparkles", title: "Zero Hidden Deductions", description: "Full purchase price credited with no restocking fees." },
        ],
        sections: [
          { heading: "1. Refund Timelines", content: "Approved refunds are credited directly back to the original UPI, Card, or Netbanking source within 3 to 5 business days upon atelier inspection." },
          { heading: "2. Store Credit Bonus", content: "Patrons may elect to receive an instant Maison Store Credit voucher valued at 110% of their return value, usable across any current or seasonal limited edition extraits." },
          { heading: "3. Non-Refundable Items", content: "Flacons where the primary cellophane or wax seal has been opened or personalized bespoke formulations are not eligible for monetary refund." },
        ],
      },
    ];

    for (const p of policies) {
      await Information.findOneAndUpdate({ policy_type: p.policy_type }, { $set: p }, { upsert: true });
    }
    console.log("✅ Dynamic Policies seeded");

    // 6. Coupons
    const coupons = [
      {
        code: "ROYAL10",
        discountType: "percentage",
        discountValue: 10,
        minOrderValue: 999,
        expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        description: "10% off on royal orders above ₹999",
      },
      {
        code: "ROYAL20",
        discountType: "percentage",
        discountValue: 20,
        minOrderValue: 2499,
        maxDiscountAmount: 1000,
        expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        description: "20% off on connoisseur orders above ₹2,499",
      },
    ];

    for (const cp of coupons) {
      await Coupon.findOneAndUpdate({ code: cp.code }, { $set: cp }, { upsert: true });
    }
    console.log("✅ Promo Coupons seeded");

    // 7. Video Reviews (Shoppable Reels)
    const videoReels = [
      {
        title: "14-Hour Longevity Test in 42°C Dubai Heat",
        videoUrl: "https://cdn.pixabay.com/video/2020/05/25/40134-424754593_large.mp4",
        posterImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
        duration: "0:45",
        creator: {
          name: "Yasmin Al-Maktoum",
          handle: "@yasmin.scents",
          location: "Dubai, UAE",
        },
        rating: 5,
        badge: "14h Wear Verified",
        quote: "One swipe on the wrist at 8 AM. Still projecting a rich amber-oud sillage at 11 PM after walking outdoors in the Dubai sun. 0% alcohol makes an unbelievable difference.",
        taggedProduct: savedProducts["oud-imperial-25-year"],
        orderIndex: 1,
      },
      {
        title: "Unboxing the 12ml Crystal Flacon & Glass Wand",
        videoUrl: "https://cdn.pixabay.com/video/2020/05/25/40134-424754593_large.mp4",
        posterImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
        duration: "0:38",
        creator: {
          name: "Tariq V. Kensington",
          handle: "@tariq.fragrance",
          location: "London, UK",
        },
        rating: 5,
        badge: "Heirloom Flacon",
        quote: "The velvet weight in hand is unmatched. The glass wand dispenses the exact drop needed for neck and pulse points.",
        taggedProduct: savedProducts["taif-rose-extrait"],
        orderIndex: 2,
      },
    ];

    for (const v of videoReels) {
      await VideoReview.findOneAndUpdate({ title: v.title }, { $set: v }, { upsert: true });
    }
    console.log("✅ Shoppable Video Reels seeded");

    // 8. Site Settings
    await SiteSetting.findOneAndUpdate(
      {},
      {
        $set: {
          announcementBarText: "Complimentary Pure Velvet Pouch & 3ml Sample on All Orders Above ₹2,999",
          freeShippingThreshold: 1500,
          standardShippingFee: 150,
          supportEmail: "concierge@spiritofarabian.com",
          supportPhone: "+91 98765 43210",
        },
      },
      { upsert: true }
    );
    console.log("✅ Site Settings seeded");

    // 9. Sample Demo Orders with Active Shipments
    const Order = require("./models/order");
    const Shipment = require("./models/shipment");

    let demoOrder1 = await Order.findOne({ orderNumber: "SOA-89421" });
    if (!demoOrder1) {
      demoOrder1 = await Order.create({
        orderNumber: "SOA-89421",
        user: admin._id,
        customerDetails: {
          fullName: "Lord Alexandre Vance",
          email: "alexandre@spiritofarabian.com",
          phone: "+91 98765 43210",
        },
        shippingAddress: {
          street: "740 Royal Palms, Penthouse A",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001",
          country: "India",
        },
        items: [
          {
            product: savedProducts["oud-imperial-25-year"],
            name: "Oud Impérial 25-Year Extrait",
            size: "6ml Royal Bottle",
            price: 2799,
            quantity: 1,
            itemType: "single_attar",
            image: "/images/cambodian-oud.jpg",
          },
          {
            product: savedProducts["taif-rose-extrait"],
            name: "Taif Rose Extrait",
            size: "6ml Royal Bottle",
            price: 2399,
            quantity: 1,
            itemType: "single_attar",
            image: "/images/taif-rose.jpg",
          },
        ],
        subTotal: 5198,
        shippingFee: 0,
        totalAmount: 5198,
        paymentMethod: "RAZORPAY",
        paymentStatus: "Paid",
        orderStatus: "Dispatched",
        tracking: {
          carrier: "BlueDart Express Air Insured",
          trackingNumber: "BD-894210492",
          estimatedDelivery: new Date(Date.now() + 2 * 24 * 3600000),
          history: [
            {
              status: "Order Confirmed",
              location: "Dubai Royal Atelier, UAE",
              timestamp: new Date(Date.now() - 36 * 3600000),
              note: "Pure botanical extraits drawn from antique copper alembics.",
            },
            {
              status: "Artisan Packaging",
              location: "Dubai Logistics Hub, UAE",
              timestamp: new Date(Date.now() - 24 * 3600000),
              note: "Cedar vault box sealed with velvet security seal.",
            },
            {
              status: "Dispatched",
              location: "Express Air Transit Station",
              timestamp: new Date(Date.now() - 10 * 3600000),
              note: "Handed over to priority air cargo flight.",
            },
          ],
        },
      });

      const demoShipment1 = await Shipment.create({
        order: demoOrder1._id,
        orderNumber: "SOA-89421",
        provider: "shiprocket",
        providerOrderId: "SR-89421",
        providerShipmentId: "SR-SHIP-89421",
        awbCode: "BD-894210492",
        courierName: "BlueDart Express Air Insured",
        status: "in_transit",
        totalWeightGrams: 350,
        labelUrl: "https://shiprocket.co/mock-shipping-label.pdf",
        pickupTokenNumber: "PKP-89421",
        trackingEvents: [
          {
            status: "created",
            location: "Boutique Dispatch Hub",
            description: "Shipment registered with BlueDart logistics.",
            timestamp: new Date(Date.now() - 30 * 3600000),
          },
          {
            status: "awb_assigned",
            location: "Logistics Hub",
            description: "Air Waybill BD-894210492 generated.",
            timestamp: new Date(Date.now() - 26 * 3600000),
          },
          {
            status: "picked_up",
            location: "Atelier Vault Hub",
            description: "Collected and placed in temperature-controlled security container.",
            timestamp: new Date(Date.now() - 20 * 3600000),
          },
          {
            status: "in_transit",
            location: "Express Air Terminal",
            description: "Air consignment departed for destination gateway.",
            timestamp: new Date(Date.now() - 8 * 3600000),
          },
        ],
      });

      demoOrder1.shipment = demoShipment1._id;
      await demoOrder1.save();
      console.log("✅ Demo Order SOA-89421 & Shipment seeded");
    }

    // 10. Seed Rich Editorial Journal Articles for Google AdSense & SEO
    console.log("Seeding Haute Parfumerie Journal Articles...");
    const articles = [
      {
        slug: "taif-rose-dawn-harvest",
        title: "The 5AM Harvest: Distilling Taif’s Gilded Mountain Roses",
        excerpt: "Why the world’s most precious 30-petal Damask roses must be hand-picked before sunrise strikes the high mountain valleys of Al-Hada.",
        category: "Artisanal Harvest",
        readTime: "7 min read",
        coverImage: "/images/rose-sultane.jpg",
        author: "Tariq Al-Mansoor, Master Distiller",
        content: `High in the misty terraced valleys of Al-Hada, perched 2,000 meters above the shimmering Red Sea, bloom the legendary 30-petal Damask roses that have perfumed caliphs, sultans, and noble courts for centuries.\n\nThe annual spring harvest is a relentless race against morning sunlight. As soon as the desert dawn strikes the delicate petals, ambient thermal energy begins evaporating the most precious volatile terpenes—geraniol, citronellol, and phenyl ethanol. By 4:30 AM, our generational farming families are already woven through the thorny bushes, gently plucking blooms by hand into traditional willow baskets.\n\nBy 9:00 AM, over forty thousand freshly harvested petals are sealed within antique copper alembic stills (deg and bapka system), submerged in pure mountain spring water for a slow 14-day hydro-distillation.\n\nIt requires approximately 40,000 hand-picked blossoms to yield less than a single tola of pure rose ruh. The resulting Rose Sultane extrait exhibits an intoxicating multidimensional aroma that stays alive on skin for over fourteen hours.`,
      },
      {
        slug: "science-of-pure-oil-vs-alcohol",
        title: "Why Pure Perfume Oil Outlasts 100 Alcohol Sprays: The Science of Sillage",
        excerpt: "A deep dive into skin lipid binding, evaporation kinetics, and why pure botanical extraits outshine volatile commercial sprays.",
        category: "Olfactory Science",
        readTime: "8 min read",
        coverImage: "/images/ritual.jpg",
        author: "Dr. Hélène Laurent, Cosmetic Biochemist",
        content: `Commercial eau de parfum is overwhelmingly an ethanol delivery vehicle: 80% to 88% of every bottle is denatured ethyl alcohol, engineered to flash-evaporate violently within the initial minutes of application.\n\nWhile this generates rapid room projection, it strips skin lipids and exhausts 70% of aromatic compounds within ninety minutes.\n\nAttar extraits operate under lipid solubility principles. Pure botanical carrier oils share the molecular lipid profile of human sebum, integrating directly into the stratum corneum. Body heat acts as a gentle continuous engine steadily releasing notes over 14 to 24 hours.`,
      },
      {
        slug: "cambodian-oud-oak-maturation",
        title: "The Patience of Wood: Eight Years of French Oak Maturation in Wild Agarwood",
        excerpt: "How extended cellaring in toasted oak barrels rounds wild Pursat agarwood’s feral edge into velvety imperial majesty.",
        category: "Heritage Cellar",
        readTime: "9 min read",
        coverImage: "/images/oud-imperial.jpg",
        author: "Alexandre Vance, Founder",
        content: `Wild agarwood from Pursat, Cambodia, possesses an intensely pungent, animalic power when freshly distilled. At SPIRIT OF ARABIAN, we commit raw distillates to lightly toasted French oak barrels for eight years.\n\nMicro-oxygenation through the wood pores allows tannins and oak lactones to round off sharp sulfurous notes, transmuting them into warm facets of dried stone fruit, leather, and dark honey.\n\nThe resulting Oud Impérial is an aristocratic masterpiece that continues to gain value and complexity for decades.`,
      },
      {
        slug: "the-art-of-attar-layering",
        title: "The Royal Art of Attar Layering: Crafting an Unforgettable Signature Scent",
        excerpt: "A masterclass in pairing contrasting densities, molecular weights, and pulse-point rituals to engineer a fragrance completely unique to you.",
        category: "Masterclass",
        readTime: "7 min read",
        coverImage: "/images/hero-perfume.jpg",
        author: "Zayd Al-Hashimi, Senior Perfumer",
        content: `In the royal courts of the Levant, wearing a single unblended fragrance was considered amateur. True aristocrats always layered dense balsamic resins with radiant florals and clean musks.\n\nAnchor with dark agarwood or amber at warm pulse points, bridge with a romantic rose heart, and crown with crystalline white botanical musk across collarbones for radiant projection.`,
      },
      {
        slug: "kannauj-the-perfume-capital",
        title: "Kannauj: The 1,000-Year-Old Clay and Copper Heritage of India’s Perfume Capital",
        excerpt: "Exploring the living ancient technology of deg-bapka distillation, petrichor Mitti attar, and the riverbank artisans of Uttar Pradesh.",
        category: "Heritage Cellar",
        readTime: "8 min read",
        coverImage: "/images/arabian-brand-assets.jpg",
        author: "Ananya Sharma, Botanical Historian",
        content: `Along the banks of the Ganges River lies Kannauj, where artisans have practiced hydro-distillation in hand-beaten copper degs over wood fires for a millennium.\n\nHere, half-baked alluvial clay is distilled into sandalwood oil to produce Mitti Attar—the pure aroma of first rain on dry summer soil.`,
      },
      {
        slug: "understanding-fragrance-pyramid",
        title: "Demystifying Fragrance Pyramids: How Top, Heart, and Base Notes Unfold",
        excerpt: "Learn how molecular weights dictate volatility, how transition accords bridge contrasting layers, and how to train your nose to detect subtle undertones.",
        category: "Olfactory Science",
        readTime: "6 min read",
        coverImage: "/images/discovery-set.jpg",
        author: "Dr. Hélène Laurent, Cosmetic Biochemist",
        content: `Fragrance architecture rests upon volatile Top notes (citrus, aldehydes), harmonic Heart notes (rose, jasmine, saffron), and deep, resonant Base anchors (agarwood, amber resins, roots).\n\nA truly great extrait achieves seamless transitions between layers without jarring shifts.`,
      },
      {
        slug: "amber-vs-ambergris",
        title: "Amber vs. Ambergris: Demystifying Perfumery’s Most Misunderstood Golden Accords",
        excerpt: "Clearing the confusion between fossilized tree resins, floating ocean ambergris, and sweet botanical amber accords.",
        category: "Artisanal Harvest",
        readTime: "7 min read",
        coverImage: "/images/oud-imperial.jpg",
        author: "Alexandre Vance, Founder",
        content: `Amber is a warm botanical resin accord (labdanum, benzoin, vanilla), while ambergris is a rare oceanic secretion cured by seawater and sunshine over decades.\n\nOur formulations honor both: fossilized Himalayan amber for sweetness, and ethically gathered ocean-cast ambergris for radiant animalic sillage.`,
      },
      {
        slug: "alcohol-free-benefits",
        title: "7 Uncompromising Benefits of Alcohol-Free Attar Oils for Sensitive Skin and Wellbeing",
        excerpt: "Why discerning fragrance lovers worldwide are abandoning commercial alcohol sprays in favor of pure botanical extraits.",
        category: "Olfactory Science",
        readTime: "6 min read",
        coverImage: "/images/ritual.jpg",
        author: "Dr. Hélène Laurent, Cosmetic Biochemist",
        content: `Pure attar oils are hypoallergenic, promote skin moisture, last 14-20 continuous hours, prevent indoor aerosol pollution, and align seamlessly with sacred rituals and halal lifestyles.`,
      },
      {
        slug: "how-to-store-precious-attars",
        title: "How to Store, Preserve, and Vintage-Age Rare Attar Oils: The Connoisseur’s Handbook",
        excerpt: "Essential guidelines on ultraviolet light defense, ambient humidity, flacon sealing, and vintage maturation dynamics.",
        category: "Masterclass",
        readTime: "6 min read",
        coverImage: "/images/arabian-vault-box.jpg",
        author: "Zayd Al-Hashimi, Senior Perfumer",
        content: `Defend oils against ultraviolet breakdown by storing in opaque velvet-lined coffrets. Maintain a stable ambient temperature (16°C to 22°C) away from high-humidity bathrooms to allow smooth vintage maturation.`,
      },
      {
        slug: "the-mystique-of-pure-musk",
        title: "Botanical Musk vs. Synthetic Ketones: The Clean Chemistry of Musk Céleste",
        excerpt: "Tracing the evolution of perfumery’s most captivating note from ancient cruelty-free botanical substitutes to radiant modern clean extraits.",
        category: "Olfactory Science",
        readTime: "7 min read",
        coverImage: "/images/rose-sultane.jpg",
        author: "Dr. Hélène Laurent, Cosmetic Biochemist",
        content: `Instead of animal deer musk or petrochemical synthetic musks, we extract clean botanical macrocyclic ambrettolide from cold-pressed ambrette seeds and angelica roots for silky, intimate elegance.`,
      },
      {
        slug: "frankincense-and-myrrh-origins",
        title: "Tears of the Desert: The Sacred Resin Route of Frankincense & Omani Myrrh",
        excerpt: "Following the historic incense trails through Dhofar’s arid wadis and the ancestral harvesting of Boswellia sacra gum resin.",
        category: "Artisanal Harvest",
        readTime: "8 min read",
        coverImage: "/images/oud-imperial.jpg",
        author: "Tariq Al-Mansoor, Master Distiller",
        content: `From limestone cliffs in Dhofar, Oman, Boswellia sacra trees yield crystalline tears of Royal Green Hojari frankincense, offering fresh notes of lime peel, pine needles, and sweet balsamic peace.`,
      },
      {
        slug: "the-evolution-of-arabic-perfumery",
        title: "From Silk Road Caravans to Modern Niche Haute Parfumerie: The 14-Century Legacy of Arabian Attars",
        excerpt: "How the golden age of Islamic science, Ibn Sina’s steam alembic inventions, and centuries of spice routes shaped global modern luxury perfumery.",
        category: "Heritage Cellar",
        readTime: "9 min read",
        coverImage: "/images/hero-perfume.jpg",
        author: "Ananya Sharma, Botanical Historian",
        content: `From Ibn Sina's 10th-century steam condensing inventions to the royal courts of Cordoba and Baghdad, Arabian perfumery laid the foundations for global haute parfumerie.`,
      },
    ];

    for (const art of articles) {
      await Journal.findOneAndUpdate(
        { slug: art.slug },
        { $set: { ...art, isPublished: true } },
        { upsert: true, new: true }
      );
    }
    console.log(`✅ ${articles.length} Haute Parfumerie Articles seeded into Journal!`);

    console.log("\n==================================================");
    console.log("👑 SPIRIT OF ARABIAN DATABASE SEEDING COMPLETE!");
    console.log("==================================================");
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);
    process.exit(1);
  }
};

seedDatabase();
