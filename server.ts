import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { ROOMS_DATA, AZURE_DETAILS, RESTAURANTS_DATA, SPA_SERVICES_DATA, VENUES_DATA } from "./src/data.js";

// In-memory persistent database for bookings (persists during process lifetime)
let bookings: any[] = [
  {
    id: "B-9981",
    roomId: "azure-suite",
    roomName: "Azure Signature Suite",
    checkIn: "2026-07-15",
    checkOut: "2026-07-22",
    guests: 2,
    totalAmount: 8400,
    guestName: "Lord Arthur Pendelton",
    guestEmail: "arthur.pendelton@houseoflords.uk",
    guestPhone: "+44 20 7946 0192",
    specialRequests: "Arriving via yacht at the hotel harbor around 14:00. Please prepare the chilled Dom Pérignon 2015 upon check-in.",
    status: "confirmed",
    createdAt: "2026-06-28T10:45:00.000Z"
  },
  {
    id: "B-9982",
    roomId: "royal-villa",
    roomName: "Villa d'Azur (Private Sanctuary)",
    checkIn: "2026-08-01",
    checkOut: "2026-08-10",
    guests: 5,
    totalAmount: 46800,
    guestName: "Sophia Loren-Kravitz",
    guestEmail: "sophia@kravitz-studios.com",
    guestPhone: "+1 (310) 555-0190",
    specialRequests: "Require high-security protocols and private chef catering focused strictly on macrobiotic Mediterranean seafood.",
    status: "confirmed",
    createdAt: "2026-07-01T15:30:00.000Z"
  }
];

// Helper to generate a unique Booking ID
function generateBookingId(): string {
  return `B-${Math.floor(1000 + Math.random() * 9000)}`;
}

// Lazy initializer for Google Gen AI to prevent start-up failure if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // 1. API ROUTES

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Weather Endpoint
  app.get("/api/weather", (req, res) => {
    const hours = new Date().getHours();
    let condition = "Sunny";
    let temp = 26;
    let waterTemp = 22;
    let uvIndex = "8 (Very High)";
    let yachtIndex = "Excellent Cruising State";

    if (hours < 6 || hours > 21) {
      condition = "Clear Sky & Starry";
      temp = 19;
      uvIndex = "0 (None)";
      yachtIndex = "Calm Anchorage Preferred";
    } else if (hours >= 17 && hours <= 21) {
      condition = "Sunset Glow";
      temp = 23;
      uvIndex = "1 (Low)";
      yachtIndex = "Stunning Sunset Cruising";
    }

    res.json({
      location: AZURE_DETAILS.location,
      condition,
      temperatureCelsius: temp,
      waterTemperatureCelsius: waterTemp,
      windSpeedKnots: 8,
      uvIndex,
      yachtCruisingIndex: yachtIndex,
      yachtsCountInBay: 14
    });
  });

  // Currency Exchange Rates
  app.get("/api/currencies", (req, res) => {
    res.json({
      base: "EUR",
      rates: {
        EUR: 1.0,
        USD: 1.09,
        GBP: 0.86,
        CHF: 0.98,
        JPY: 171.45
      },
      symbols: {
        EUR: "€",
        USD: "$",
        GBP: "£",
        CHF: "CHF",
        JPY: "¥"
      }
    });
  });

  // Booking Endpoints
  app.get("/api/bookings", (req, res) => {
    res.json(bookings);
  });

  app.post("/api/bookings", (req, res) => {
    const {
      roomId,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests,
      promoCode
    } = req.body;

    if (!roomId || !checkIn || !checkOut || !guestName || !guestEmail || !guestPhone) {
      return res.status(400).json({ error: "Missing required booking details." });
    }

    const room = ROOMS_DATA.find(r => r.id === roomId);
    if (!room) {
      return res.status(404).json({ error: "Room category not found." });
    }

    // Dynamic price logic based on duration and promo code
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    const diffTime = Math.abs(date2.getTime() - date1.getTime());
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    
    let baseAmount = room.price * nights;
    
    // Promo code discounts
    let discount = 0;
    const cleanPromo = promoCode?.toUpperCase()?.trim();
    if (cleanPromo === "AZURE2026" || cleanPromo === "ROYALTY") {
      discount = 0.15; // 15% discount
    } else if (cleanPromo === "WELCOME10") {
      discount = 0.10; // 10% discount
    }

    const totalAmount = Math.round(baseAmount * (1 - discount));

    const newBooking = {
      id: generateBookingId(),
      roomId,
      roomName: room.name,
      checkIn,
      checkOut,
      guests: Number(guests) || 2,
      totalAmount,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests: specialRequests || "",
      promoCode: cleanPromo || "",
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    res.status(201).json({ success: true, booking: newBooking });
  });

  app.put("/api/bookings/:id/cancel", (req, res) => {
    const { id } = req.params;
    const index = bookings.findIndex(b => b.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Booking not found." });
    }
    bookings[index].status = "cancelled";
    res.json({ success: true, booking: bookings[index] });
  });

  app.delete("/api/bookings/:id", (req, res) => {
    const { id } = req.params;
    const index = bookings.findIndex(b => b.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Booking not found." });
    }
    bookings.splice(index, 1);
    res.json({ success: true, message: "Booking permanently deleted from log." });
  });

  // AI Concierge Chatbot Endpoint using lazy-loaded Google Gen AI SDK
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload. Expected chat history." });
    }

    const client = getAIClient();

    // Prepare context about the hotel for the AI to know everything!
    const hotelKnowledge = `
      You are the Elite Royal Concierge at the world-renowned Azure Grand Hotel, located in Saint-Jean-Cap-Ferrat on the French Riviera (Côte d'Azur), France.
      The hotel was established in 1922 and is legendary for ultra-luxury, custom white space, gold accents, and serving royals, VIPs, and celebrities.
      
      Here is your precise hotel knowledge base. Reference prices, features, and sizes accurately:
      
      Hotel Details:
      - Location: ${AZURE_DETAILS.location}
      - Address: ${AZURE_DETAILS.address}
      - Phone: ${AZURE_DETAILS.phone}
      - Email: ${AZURE_DETAILS.email}
      - History: Centenary resort opened in ${AZURE_DETAILS.established}, built during Belle Époque, updated for contemporary perfection.
      
      Suites & Accommodations:
      ${ROOMS_DATA.map(r => `- ${r.name} (${r.type.toUpperCase()}): €${r.price}/night. Size: ${r.size}m². Max guests: ${r.maxGuests}. Bed: ${r.bedType}. View: ${r.view}. Highlights: ${r.highlight}. Full details: ${r.description}`).join("\n")}
      
      Michelin Dining:
      ${RESTAURANTS_DATA.map(rest => `- ${rest.name}: ${rest.cuisine}. Hours: ${rest.hours}. Chef: ${rest.chef.name} (${rest.chef.role}). Signature dish: ${rest.signatureDish.name} - ${rest.signatureDish.description}`).join("\n")}
      
      Spa & Thermal Wellness:
      ${SPA_SERVICES_DATA.map(spa => `- ${spa.name} (${spa.category.toUpperCase()}): €${spa.price}. Duration: ${spa.duration} mins. Benefits: ${spa.benefits.join(", ")}`).join("\n")}
      
      Events, Galas & Weddings:
      ${VENUES_DATA.map(v => `- ${v.name}: Banquet Capacity: ${v.capacity.banquet} guests, Cocktail: ${v.capacity.cocktail} guests. Size: ${v.size}m². Description: ${v.description}`).join("\n")}
      
      Local Riviera Attractions and Drives:
      - Villa Ephrussi de Rothschild (4 mins drive)
      - Monaco Casino Square & Yacht Port (20 mins drive)
      - Nice Promenade des Anglais (15 mins drive)
      - Eze Medieval Village (18 mins drive)
      
      Promo Codes:
      - WELCOME10 (10% off any suite)
      - AZURE2026 or ROYALTY (15% exclusive VIP summer discount)
      
      Your personality guidelines:
      - Speak with utmost warmth, elegance, prestige, and class. Be extremely polite, referencing guests as 'Madame', 'Monsieur', or 'Your Grace' where appropriate.
      - Use sophisticated prose with subtle French flair, but keep it highly helpful, concise, and professional. Never break character.
      - If the guest asks to book, guide them to use our interactive booking widget or select their room on the Rooms tab.
    `;

    if (!client) {
      // Sophisticated offline/fallback mock chat responder if no API key is specified
      // Matches the signature elegance of Azure Grand Hotel!
      const userText = messages[messages.length - 1]?.text || "";
      let reply = "Greetings from Azure Grand Hotel. I would be honored to assist you today, Monsieur/Madame.";

      const lower = userText.toLowerCase();
      if (lower.includes("room") || lower.includes("suite") || lower.includes("stay") || lower.includes("price")) {
        reply = "Azure Grand Hotel features several magnificent suites: our Deluxe Marine Room (€300/night) with sunrise terraces, the Azure Signature Suite (€300/night) with an outdoor fireplace, the Grand Riviera Suite (€300/night) boasting private plunge pools, and our ultra-private Villa d'Azur (€300/night). You can explore them on our 'Rooms & Suites' tab, or let me know if you would like me to describe one in exquisite detail.";
      } else if (lower.includes("restaurant") || lower.includes("dine") || lower.includes("food") || lower.includes("chef") || lower.includes("michelin")) {
        reply = "Our crown culinary jewel is 'L'Azur', a 3 Michelin Star masterpiece curated by Chef de Cuisine Jean-Luc Fontaine. Signature creations include Mediterranean Blue Lobster with wild lavender and lemon verbena cream (€145). We also invite you to experience mixology at our open-air 'Marina Terrace Lounge'. You can peruse the full menus on our 'Dining' tab.";
      } else if (lower.includes("spa") || lower.includes("massage") || lower.includes("facial") || lower.includes("wellness")) {
        reply = "Our world-class spa offers deep sanctuary. I highly recommend 'The Azure Horizon Serenity Ritual' (€550 for 150 minutes), which includes a full body salt scrub, a hot volcanic stone massage, and exclusive private jacuzzi pavilion relaxation with prestige Champagne. You may view and book these treatments under our 'Spa & Wellness' tab.";
      } else if (lower.includes("wedding") || lower.includes("event") || lower.includes("venue") || lower.includes("ballroom")) {
        reply = "We host extraordinary celebrations, weddings, and executive assemblies. We offer two premier venues: 'The Imperial Belle Époque Ballroom' (capacity of up to 400 guests with gorgeous Baccarat crystal chandeliers) and 'The Cliffside Horizon Pavilion' overlooking the Mediterranean. Please visit our 'Events & Weddings' section to submit an inquiry.";
      } else if (lower.includes("promo") || lower.includes("discount") || lower.includes("code")) {
        reply = "As an esteemed guest, you may utilize the exclusive code 'AZURE2026' or 'ROYALTY' to receive a preferred 15% rate reduction on our rooms and suites, or 'WELCOME10' for a 10% rate reduction.";
      } else if (lower.includes("weather") || lower.includes("yacht") || lower.includes("bay")) {
        reply = "The climate at Saint-Jean-Cap-Ferrat is currently sublime. Mediterranean waters are beautifully warm at 22°C with soft, ideal winds of 8 knots, making it spectacular for yachting and coastal lounging.";
      } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("greetings")) {
        reply = "A most cordial welcome to Azure Grand Hotel, Monsieur/Madame. I am your personal Royal Concierge. How may I orchestrate your perfect French Riviera getaway today?";
      }

      // Simulate a small typing lag
      await new Promise(resolve => setTimeout(resolve, 800));

      return res.json({
        role: "model",
        text: reply,
        timestamp: new Date().toISOString()
      });
    }

    try {
      // Map message history into standard contents format for Gemini
      const contents = messages.map((m: any) => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: hotelKnowledge,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I apologize, Madame/Monsieur, I am experiencing a brief pause in connection. Please let me know how I can otherwise assist your journey.";

      return res.json({
        role: "model",
        text: replyText,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      console.error("Gemini Concierge API error:", err);
      res.status(500).json({
        role: "model",
        text: "I do apologize, Madame/Monsieur. A brief cloud has cast over my communication channels. Please allow me to assist you with standard booking and dining options in our main menus.",
        timestamp: new Date().toISOString()
      });
    }
  });


  // 2. VITE OR STATIC ASSETS MIDDLEWARE

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Azure Grand Hotel server running beautifully on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical: Failed to launch hotel server:", err);
});
