-- CreateTable
CREATE TABLE "PasswordResetToken" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "scope" TEXT NOT NULL DEFAULT 'CUSTOMER',
    "expiresAt" DATETIME NOT NULL,
    "consumedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PasswordResetToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Destination" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "bestTimeToVisit" TEXT NOT NULL DEFAULT '',
    "startingPrice" INTEGER NOT NULL DEFAULT 0,
    "rating" REAL NOT NULL DEFAULT 4.8,
    "image" TEXT NOT NULL,
    "highlights" JSONB NOT NULL DEFAULT [],
    "howToReach" JSONB,
    "isPopular" BOOLEAN NOT NULL DEFAULT true,
    "popularOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Tour" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "destinationId" TEXT,
    "destinationName" TEXT NOT NULL,
    "state" TEXT NOT NULL DEFAULT '',
    "durationDays" INTEGER NOT NULL,
    "durationNights" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "childPrice" INTEGER,
    "groupPrice" INTEGER,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "heroImage" TEXT NOT NULL,
    "images" JSONB NOT NULL DEFAULT [],
    "itinerary" JSONB NOT NULL DEFAULT [],
    "availabilityStatus" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "availableDates" JSONB NOT NULL DEFAULT [],
    "maxGroupSize" INTEGER,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Tour_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Offer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "badge" TEXT NOT NULL DEFAULT 'Special Offer',
    "discountLabel" TEXT NOT NULL,
    "discountPercent" INTEGER NOT NULL DEFAULT 0,
    "promoCode" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "perks" JSONB NOT NULL DEFAULT [],
    "image" TEXT NOT NULL,
    "startsAt" DATETIME,
    "expiresAt" DATETIME,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "packageId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Offer_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "Package" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MediaImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "thumbnailUrl" TEXT NOT NULL,
    "publicId" TEXT,
    "title" TEXT NOT NULL DEFAULT '',
    "altText" TEXT NOT NULL DEFAULT '',
    "caption" TEXT NOT NULL DEFAULT '',
    "category" TEXT NOT NULL DEFAULT 'GENERAL',
    "mimeType" TEXT NOT NULL DEFAULT 'image/webp',
    "sizeBytes" INTEGER NOT NULL DEFAULT 0,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "packageId" TEXT,
    "destinationId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "MediaImage_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "Package" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "MediaImage_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "whatsappNumber" TEXT NOT NULL DEFAULT '918870382989',
    "defaultEnquiryMessage" TEXT NOT NULL DEFAULT 'Hello VG Holidays! I would like help planning a custom India holiday package.',
    "packageEnquiryTemplate" TEXT NOT NULL DEFAULT 'Hello, I am interested in the [Package Name] package.

Please share more details about:
- Package price
- Travel dates
- Availability
- Inclusions and exclusions',
    "businessName" TEXT NOT NULL DEFAULT 'VG Holidays',
    "tagline" TEXT NOT NULL DEFAULT 'Journeys Across India',
    "phoneDisplay" TEXT NOT NULL DEFAULT '+91 88703 82989',
    "contactEmail" TEXT NOT NULL DEFAULT 'info@vgholidays.in',
    "address" TEXT NOT NULL DEFAULT 'VG Holidays Suite 402, Tourism Plaza, New Delhi, India 110001',
    "workingHours" TEXT NOT NULL DEFAULT 'Mon - Sat: 9:00 AM - 8:00 PM IST',
    "instagramUrl" TEXT NOT NULL DEFAULT 'https://instagram.com',
    "facebookUrl" TEXT NOT NULL DEFAULT 'https://facebook.com',
    "youtubeUrl" TEXT NOT NULL DEFAULT '',
    "footerDescription" TEXT NOT NULL DEFAULT 'Premium Indian travel agency curating bespoke domestic journeys, handpicked boutique stays, and authentic cultural explorations across India.',
    "copyrightText" TEXT NOT NULL DEFAULT 'VG Holidays. All rights reserved. Domestic Tour Specialist.',
    "homepageConfig" JSONB,
    "websiteContent" JSONB,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "AdminActivityLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "adminId" TEXT,
    "adminEmail" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT,
    "summary" TEXT NOT NULL,
    "metadata" JSONB,
    "ipAddress" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AdminActivityLog_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_OtpCode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "phone" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "codeHash" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "consumedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_OtpCode" ("attempts", "codeHash", "consumedAt", "createdAt", "expiresAt", "id", "phone", "purpose") SELECT "attempts", "codeHash", "consumedAt", "createdAt", "expiresAt", "id", "phone", "purpose" FROM "OtpCode";
DROP TABLE "OtpCode";
ALTER TABLE "new_OtpCode" RENAME TO "OtpCode";
CREATE INDEX "OtpCode_phone_purpose_idx" ON "OtpCode"("phone", "purpose");
CREATE INDEX "OtpCode_phone_purpose_createdAt_idx" ON "OtpCode"("phone", "purpose", "createdAt");
CREATE INDEX "OtpCode_email_purpose_createdAt_idx" ON "OtpCode"("email", "purpose", "createdAt");
CREATE TABLE "new_Package" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "destinationId" TEXT NOT NULL DEFAULT '',
    "state" TEXT NOT NULL DEFAULT '',
    "region" TEXT NOT NULL,
    "theme" TEXT NOT NULL DEFAULT 'Hills',
    "durationDays" INTEGER NOT NULL,
    "durationNights" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "originalPrice" INTEGER,
    "adultPrice" INTEGER,
    "childPrice" INTEGER,
    "groupPrice" INTEGER,
    "specialPrice" INTEGER,
    "specialPriceLabel" TEXT,
    "seasonalPrices" JSONB NOT NULL DEFAULT [],
    "rating" REAL NOT NULL DEFAULT 4.8,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "heroImage" TEXT NOT NULL,
    "thumbnail" TEXT NOT NULL,
    "blurDataUrl" TEXT,
    "images" JSONB NOT NULL DEFAULT [],
    "itinerary" JSONB NOT NULL DEFAULT [],
    "inclusions" JSONB NOT NULL DEFAULT [],
    "exclusions" JSONB NOT NULL DEFAULT [],
    "activities" JSONB NOT NULL DEFAULT [],
    "travelType" JSONB NOT NULL DEFAULT [],
    "accommodation" TEXT NOT NULL,
    "transportation" TEXT NOT NULL,
    "meals" TEXT NOT NULL DEFAULT '',
    "bestTimeToVisit" TEXT NOT NULL DEFAULT '',
    "preferenceTags" JSONB NOT NULL DEFAULT [],
    "unverifiedTags" JSONB NOT NULL DEFAULT [],
    "fitnessLevel" TEXT NOT NULL DEFAULT 'Moderate fitness',
    "faqs" JSONB NOT NULL DEFAULT [],
    "route" JSONB,
    "addons" JSONB,
    "isPopular" BOOLEAN NOT NULL DEFAULT true,
    "popularOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Package" ("accommodation", "activities", "addons", "bestTimeToVisit", "blurDataUrl", "createdAt", "description", "destination", "destinationId", "durationDays", "durationNights", "exclusions", "faqs", "fitnessLevel", "heroImage", "id", "images", "inclusions", "isPopular", "isPublished", "itinerary", "meals", "originalPrice", "popularOrder", "preferenceTags", "price", "rating", "region", "reviewCount", "route", "slug", "state", "summary", "theme", "thumbnail", "title", "transportation", "travelType", "unverifiedTags", "updatedAt") SELECT "accommodation", "activities", "addons", "bestTimeToVisit", "blurDataUrl", "createdAt", "description", "destination", "destinationId", "durationDays", "durationNights", "exclusions", "faqs", "fitnessLevel", "heroImage", "id", "images", "inclusions", "isPopular", "isPublished", "itinerary", "meals", "originalPrice", "popularOrder", "preferenceTags", "price", "rating", "region", "reviewCount", "route", "slug", "state", "summary", "theme", "thumbnail", "title", "transportation", "travelType", "unverifiedTags", "updatedAt" FROM "Package";
DROP TABLE "Package";
ALTER TABLE "new_Package" RENAME TO "Package";
CREATE UNIQUE INDEX "Package_slug_key" ON "Package"("slug");
CREATE INDEX "Package_slug_idx" ON "Package"("slug");
CREATE INDEX "Package_isPublished_isPopular_popularOrder_idx" ON "Package"("isPublished", "isPopular", "popularOrder");
CREATE INDEX "Package_region_idx" ON "Package"("region");
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "sessionVersion" INTEGER NOT NULL DEFAULT 1,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_User" ("createdAt", "id", "name", "passwordHash", "phone", "role", "sessionVersion", "updatedAt") SELECT "createdAt", "id", "name", "passwordHash", "phone", "role", "sessionVersion", "updatedAt" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "User_phone_idx" ON "User"("phone");
CREATE INDEX "User_email_idx" ON "User"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "PasswordResetToken_tokenHash_key" ON "PasswordResetToken"("tokenHash");

-- CreateIndex
CREATE INDEX "PasswordResetToken_userId_scope_idx" ON "PasswordResetToken"("userId", "scope");

-- CreateIndex
CREATE UNIQUE INDEX "Destination_slug_key" ON "Destination"("slug");

-- CreateIndex
CREATE INDEX "Destination_isPublished_popularOrder_idx" ON "Destination"("isPublished", "popularOrder");

-- CreateIndex
CREATE INDEX "Destination_region_idx" ON "Destination"("region");

-- CreateIndex
CREATE UNIQUE INDEX "Tour_slug_key" ON "Tour"("slug");

-- CreateIndex
CREATE INDEX "Tour_isPublished_isFeatured_idx" ON "Tour"("isPublished", "isFeatured");

-- CreateIndex
CREATE UNIQUE INDEX "Offer_slug_key" ON "Offer"("slug");

-- CreateIndex
CREATE INDEX "Offer_isActive_expiresAt_idx" ON "Offer"("isActive", "expiresAt");

-- CreateIndex
CREATE INDEX "MediaImage_category_sortOrder_idx" ON "MediaImage"("category", "sortOrder");

-- CreateIndex
CREATE INDEX "MediaImage_packageId_idx" ON "MediaImage"("packageId");

-- CreateIndex
CREATE INDEX "MediaImage_destinationId_idx" ON "MediaImage"("destinationId");

-- CreateIndex
CREATE INDEX "AdminActivityLog_createdAt_idx" ON "AdminActivityLog"("createdAt");

-- CreateIndex
CREATE INDEX "AdminActivityLog_action_idx" ON "AdminActivityLog"("action");
