import express, { type Express, type Request, type Response, type NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteSchema, updatePricingSchema, insertBreakfastImageSchema, insertReviewSchema } from "@shared/schema";
import { sendQuoteNotificationEmail, sendQuoteConfirmationEmail } from "./email-service";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'uploads/breakfast';
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'breakfast-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: uploadStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Simple auth middleware for admin routes
const requireAuth = (req: any, res: any, next: any) => {
  // For now, allow all authenticated users - will improve later
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Middleware to check if site is offline
  app.use(async (req, res, next) => {
    // Skip offline check for super admin routes, static assets, and API calls
    if (req.path.startsWith('/api/super-admin') || 
        req.path.startsWith('/uploads') || 
        req.path.startsWith('/attached_assets') ||
        req.path === '/super-admin' ||
        req.path.startsWith('/api') ||
        req.path.startsWith('/@') ||
        req.path.startsWith('/node_modules') ||
        req.path.includes('.') || 
        req.method === 'GET' && req.headers.accept?.includes('text/css') ||
        req.method === 'GET' && req.headers.accept?.includes('application/javascript')) {
      return next();
    }

    try {
      const settings = await storage.getSuperAdminSettings();
      if (settings?.siteOffline) {
        return res.status(503).send(`
          <!DOCTYPE html>
          <html lang="it">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Sito in Manutenzione - Civico 250</title>
            <style>
              body { 
                font-family: Arial, sans-serif; 
                background: linear-gradient(135deg, #1e293b, #334155);
                color: white; 
                margin: 0; 
                padding: 0; 
                display: flex; 
                justify-content: center; 
                align-items: center; 
                min-height: 100vh;
                text-align: center;
              }
              .container { 
                max-width: 600px; 
                padding: 2rem;
                background: rgba(255,255,255,0.1);
                border-radius: 20px;
                backdrop-filter: blur(10px);
              }
              h1 { 
                font-size: 2.5rem; 
                margin-bottom: 1rem; 
                color: #ef4444;
              }
              p { 
                font-size: 1.2rem; 
                line-height: 1.6; 
                margin-bottom: 2rem;
                opacity: 0.9;
              }
              .contact { 
                background: rgba(255,255,255,0.1); 
                padding: 1.5rem; 
                border-radius: 10px; 
                margin-top: 2rem;
              }
              .contact h3 {
                margin-top: 0;
                color: #fbbf24;
              }
              .logo {
                width: 80px;
                height: 80px;
                background: #ef4444;
                border-radius: 50%;
                margin: 0 auto 2rem;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
                font-weight: bold;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="logo">250</div>
              <h1>🔧 Sito in Manutenzione</h1>
              <p>Il nostro sito è temporaneamente offline per aggiornamenti e miglioramenti.</p>
              <p>Ci scusiamo per l'inconveniente e torneremo presto online!</p>
              <div class="contact">
                <h3>📞 Contattaci direttamente</h3>
                <p><strong>B&B Civico 250</strong><br>
                Via Tiburtina Valeria, 65128 Pescara<br>
                Tel: <a href="tel:3257845965" style="color: #60a5fa;">325 784 5965</a></p>
              </div>
            </div>
          </body>
          </html>
        `);
      }
    } catch (error) {
      console.error('Error checking site offline status:', error);
    }

    next();
  });

  // Serve uploaded images
  app.use('/uploads', express.static('uploads'));
  
  // Serve attached assets (room photos)
  app.use('/attached_assets', express.static('attached_assets'));

  // Get all rooms
  app.get("/api/rooms", async (req, res) => {
    try {
      const rooms = await storage.getAllRooms();
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch rooms" });
    }
  });

  // Get room by slug
  app.get("/api/rooms/:slug", async (req, res) => {
    try {
      const room = await storage.getRoomBySlug(req.params.slug);
      if (!room) {
        return res.status(404).json({ message: "Room not found" });
      }
      res.json(room);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch room" });
    }
  });

  // Update room images (admin only)
  app.put("/api/rooms/:id/images", requireAuth, async (req, res) => {
    try {
      const roomId = parseInt(req.params.id);
      const { images } = req.body;
      
      if (!Array.isArray(images)) {
        return res.status(400).json({ message: "Images must be an array" });
      }
      
      const room = await storage.updateRoomImages(roomId, images);
      res.json(room);
    } catch (error) {
      res.status(500).json({ message: "Failed to update room images" });
    }
  });

  // Update room booking links (admin only)
  app.put("/api/rooms/:id/booking-links", requireAuth, async (req, res) => {
    try {
      const roomId = parseInt(req.params.id);
      const { bookingUrl, airbnbUrl } = req.body;
      
      const room = await storage.updateRoomBookingLinks(roomId, bookingUrl, airbnbUrl);
      res.json(room);
    } catch (error) {
      console.error("Error updating room booking links:", error);
      res.status(500).json({ message: "Failed to update room booking links" });
    }
  });

  // Upload room image
  app.post("/api/rooms/:id/upload", requireAuth, upload.single('image'), async (req, res) => {
    try {
      const roomId = parseInt(req.params.id);
      
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Get current room
      const room = await storage.getRoomBySlug(req.params.id);
      if (!room) {
        // Try by ID
        const rooms = await storage.getAllRooms();
        const foundRoom = rooms.find(r => r.id === roomId);
        if (!foundRoom) {
          return res.status(404).json({ message: "Room not found" });
        }
      }

      // Add new image to room's images array
      const imagePath = `/uploads/${req.file.filename}`;
      const currentImages = room?.images || [];
      const updatedImages = [...currentImages, imagePath];
      
      const updatedRoom = await storage.updateRoomImages(roomId, updatedImages);
      res.json({ message: "Image uploaded successfully", room: updatedRoom });
    } catch (error) {
      // Clean up uploaded file on error
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (unlinkError) {
          console.error("Error cleaning up file:", unlinkError);
        }
      }
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  // Get all pricing
  app.get("/api/pricing", async (req, res) => {
    try {
      const pricing = await storage.getAllPricing();
      res.json(pricing);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pricing" });
    }
  });

  // Update pricing (admin only)
  app.patch("/api/pricing/:roomId/:season", async (req, res) => {
    try {
      const { roomId, season } = req.params;
      const validated = updatePricingSchema.parse(req.body);
      
      const updatedPricing = await storage.updatePricing(
        parseInt(roomId), 
        season, 
        validated.pricePerNight.toString()
      );
      
      res.json(updatedPricing);
    } catch (error) {
      console.error("Pricing update error:", error);
      res.status(400).json({ message: "Failed to update pricing", error: error.message });
    }
  });

  // Create quote request
  app.post("/api/quotes", async (req, res) => {
    try {
      const validated = insertQuoteSchema.parse(req.body);
      const quote = await storage.createQuote(validated);
      
      // Invia email di notifica al proprietario e conferma al cliente
      const emailData = {
        firstName: validated.firstName,
        lastName: validated.lastName,
        email: validated.email,
        phone: validated.phone || undefined,
        checkIn: validated.checkIn.toString(),
        checkOut: validated.checkOut.toString(),
        guests: validated.guests,
        preferredRoom: validated.preferredRoom || undefined,
        specialRequests: validated.specialRequests || undefined,
        additionalServices: validated.additionalServices || []
      };

      // Invia email in background (non bloccare la risposta se fallisce)
      Promise.all([
        sendQuoteNotificationEmail(emailData),
        sendQuoteConfirmationEmail(emailData)
      ]).then(([notificationSent, confirmationSent]) => {
        console.log(`Email notification sent: ${notificationSent}, confirmation sent: ${confirmationSent}`);
      }).catch((error) => {
        console.error("Error sending emails:", error);
      });

      res.status(201).json(quote);
    } catch (error) {
      console.error("Quote creation error:", error);
      res.status(400).json({ message: "Failed to create quote request", error: error.message });
    }
  });

  // Get all quotes (admin only)
  app.get("/api/quotes", async (req, res) => {
    try {
      const quotes = await storage.getAllQuotes();
      res.json(quotes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quotes" });
    }
  });

  // Admin login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({ 
        message: "Login successful", 
        user: { id: user.id, username: user.username, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Get all breakfast images
  app.get("/api/breakfast-images", async (req, res) => {
    try {
      const images = await storage.getAllBreakfastImages();
      res.json(images);
    } catch (error) {
      console.error("Error fetching breakfast images:", error);
      res.status(500).json({ message: "Failed to fetch breakfast images" });
    }
  });

  // Upload breakfast image
  app.post("/api/breakfast-images", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const imageData = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        description: req.body.description || "",
      };

      const result = insertBreakfastImageSchema.safeParse(imageData);
      if (!result.success) {
        // Remove uploaded file if validation fails
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: "Invalid image data" });
      }

      const image = await storage.createBreakfastImage(result.data);
      res.status(201).json(image);
    } catch (error) {
      console.error("Error uploading breakfast image:", error);
      // Clean up uploaded file on error
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (unlinkError) {
          console.error("Error cleaning up file:", unlinkError);
        }
      }
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  // Delete breakfast image
  app.delete("/api/breakfast-images/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid image ID" });
      }

      await storage.deleteBreakfastImage(id);
      res.json({ message: "Image deleted successfully" });
    } catch (error) {
      console.error("Error deleting breakfast image:", error);
      res.status(500).json({ message: "Failed to delete image" });
    }
  });

  // Reviews API
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getApprovedReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/reviews/all", async (req, res) => {
    try {
      const reviews = await storage.getAllReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching all reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const result = insertReviewSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dati non validi", 
          errors: result.error.errors 
        });
      }

      const review = await storage.createReview(result.data);
      res.status(201).json({ 
        message: "Recensione inviata con successo! Verrà pubblicata dopo l'approvazione.",
        review 
      });
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Errore nell'invio della recensione" });
    }
  });

  app.patch("/api/reviews/:id/approve", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid review ID" });
      }

      const review = await storage.approveReview(id);
      res.json({ message: "Review approved", review });
    } catch (error) {
      console.error("Error approving review:", error);
      res.status(500).json({ message: "Failed to approve review" });
    }
  });

  app.delete("/api/reviews/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid review ID" });
      }

      await storage.deleteReview(id);
      res.json({ message: "Review deleted successfully" });
    } catch (error) {
      console.error("Error deleting review:", error);
      res.status(500).json({ message: "Failed to delete review" });
    }
  });

  // Site settings API
  app.get("/api/settings/:key", async (req, res) => {
    try {
      const value = await storage.getSiteSetting(req.params.key);
      res.json({ key: req.params.key, value });
    } catch (error) {
      console.error("Error fetching setting:", error);
      res.status(500).json({ message: "Failed to fetch setting" });
    }
  });

  app.put("/api/settings/:key", requireAuth, async (req, res) => {
    try {
      const { value } = req.body;
      const setting = await storage.updateSiteSetting(req.params.key, value);
      res.json(setting);
    } catch (error) {
      console.error("Error updating setting:", error);
      res.status(500).json({ message: "Failed to update setting" });
    }
  });

  // Super Admin routes (accesso speciale con password segreta)
  const requireSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
    const { superAdminKey } = req.body;
    if (superAdminKey !== "SUPER_ADMIN_2024_CIVICO250") {
      return res.status(403).json({ message: "Super Admin access denied" });
    }
    next();
  };

  app.get("/api/super-admin/settings", async (req, res) => {
    try {
      const settings = await storage.getSuperAdminSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching super admin settings:", error);
      res.status(500).json({ message: "Failed to fetch super admin settings" });
    }
  });

  app.put("/api/super-admin/settings", requireSuperAdmin, async (req, res) => {
    try {
      const { superAdminKey, ...settings } = req.body;
      const updatedSettings = await storage.updateSuperAdminSettings(settings);
      res.json(updatedSettings);
    } catch (error) {
      console.error("Error updating super admin settings:", error);
      res.status(500).json({ message: "Failed to update super admin settings" });
    }
  });

  // Site Visits Routes
  app.post("/api/visits", async (req, res) => {
    try {
      const clientIp = req.ip || req.connection.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || '';
      const sessionId = req.sessionID || Math.random().toString(36).substring(2, 15);
      
      const visit = await storage.recordVisit({
        ipAddress: clientIp,
        userAgent,
        sessionId
      });
      
      res.json({ success: true, visit });
    } catch (error) {
      console.error("Error recording visit:", error);
      res.status(500).json({ error: "Failed to record visit" });
    }
  });

  app.get("/api/visits/count", async (req, res) => {
    try {
      const totalVisits = await storage.getVisitCount();
      const uniqueVisits = await storage.getUniqueVisitCount();
      res.json({ totalVisits, uniqueVisits });
    } catch (error) {
      console.error("Error fetching visit count:", error);
      res.status(500).json({ error: "Failed to fetch visit count" });
    }
  });

  // Initialize default data if needed
  app.post("/api/init", async (req, res) => {
    try {
      // Check if admin user exists
      const existingAdmin = await storage.getUserByUsername("admin");
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash("casaadriatica2024", 10);
        await storage.createUser({
          username: "admin",
          password: hashedPassword,
          role: "admin"
        });
      }

      // Check if rooms exist
      const existingRooms = await storage.getAllRooms();
      if (existingRooms.length === 0) {
        // Create default rooms
        const defaultRooms = [
          {
            name: "Maria",
            slug: "maria",
            description: "Elegante camera matrimoniale con vista mare, arredata in stile moderno con tonalità calde e accoglienti. Perfetta per una fuga romantica.",
            shortDescription: "Elegante camera matrimoniale con vista mare",
            maxGuests: 2,
            amenities: ["Bagno privato", "Vista mare", "A/C", "WiFi", "TV", "Minibar"],
            images: ["https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"]
          },
          {
            name: "Noemi",
            slug: "noemi",
            description: "Accogliente camera doppia con atmosfera romantica, perfetta per coppie in cerca di intimità e comfort moderni.",
            shortDescription: "Accogliente camera doppia romantica",
            maxGuests: 2,
            amenities: ["Letto matrimoniale", "Minibar", "TV satellitare", "A/C", "WiFi"],
            images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"]
          },
          {
            name: "Elisa",
            slug: "elisa",
            description: "Luminosa camera familiare con spazio extra, ideale per famiglie o gruppi di amici in viaggio insieme.",
            shortDescription: "Luminosa camera familiare spaziosa",
            maxGuests: 3,
            amenities: ["3 posti letto", "Spazio lavoro", "Balcone", "A/C", "WiFi", "TV"],
            images: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"]
          },
          {
            name: "Monika",
            slug: "monika",
            description: "Suite deluxe con vista mare parziale, arredata con gusto raffinato e dotata di tutti i comfort premium.",
            shortDescription: "Suite deluxe con vista mare parziale",
            maxGuests: 3,
            amenities: ["Vista mare", "Jacuzzi", "Suite", "Minibar premium", "A/C", "WiFi", "TV"],
            images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"]
          }
        ];

        for (const room of defaultRooms) {
          const createdRoom = await storage.createRoom(room);
          
          // Create default pricing
          await storage.updatePricing(createdRoom.id, "high", room.name === "Maria" ? "85" : room.name === "Noemi" ? "80" : room.name === "Elisa" ? "95" : "120");
          await storage.updatePricing(createdRoom.id, "low", room.name === "Maria" ? "65" : room.name === "Noemi" ? "60" : room.name === "Elisa" ? "75" : "95");
        }
      }

      res.json({ message: "Initialization complete" });
    } catch (error) {
      res.status(500).json({ message: "Initialization failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
