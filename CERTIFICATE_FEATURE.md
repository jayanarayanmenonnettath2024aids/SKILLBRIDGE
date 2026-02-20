# Certificate Verification & Gamification Feature

## Overview

This feature adds comprehensive certificate verification with authenticity scoring and gamification to the SkillBridge platform. Users can upload certificates which are then verified for authenticity, scored for value, and rewarded with points and badges.

## 🎯 Features

### 1. **Certificate Upload & Verification**
- Support for multiple file formats (JPG, PNG, PDF up to 5MB)
- Drag & drop or click to upload
- Manual entry of certificate details for better verification

### 2. **Multi-Level Verification System**

#### **API Verification (Highest Confidence)**
- For trusted organizations with verification APIs
- Direct validation with organization database
- Includes: Google, Microsoft, NPTEL, SWAYAM, Skill India, NSDC, AWS, Coursera, edX, etc.

#### **Visual Authenticity Checks**
For certificates without API verification (offline hackathons, workshops):
- **QR Code Detection** (20 points)
- **Authorized Signature** (15 points)
- **Official Seal/Stamp** (15 points)
- **Text Quality/OCR Confidence** (20 points)
- **Unique Certificate ID** (15 points)
- **Issue Date Present** (10 points)
- **Professional Layout** (15 points)

### 3. **Scoring System**

Each certificate receives three scores:

#### **Authenticity Score (0-100)**
- Measures how genuine/legitimate the certificate appears
- Based on verification method and visual checks
- API verified: 95-100
- Trusted org + high visual: 85-95
- Unknown org: Based on visual checks

#### **Value Score (0-100)**
Factors considered:
- **Organization Prestige** (40%)
- **Industry Relevance** (25%)
- **Recency** (20%)
- **Market Demand** (15%)

#### **Overall Score (0-100)**
- Weighted average: Authenticity (60%) + Value (40%)

### 4. **Gamification System**

#### **Points System**
- Points awarded based on certificate scores
- Base points: Overall Score / 10 (1-10 points)
- Bonus for verified: +15 points
- Bonus for high-value: +10 points

#### **Badges**
Earned based on certificate attributes:
- **Tech Certified** 💻 - Certificates from tech companies
- **Govt Verified** 🏛️ - Government organization certificates
- **Competitor** 🏆 - Competition/hackathon certificates
- **Premium Learning** 🌟 - High-value certificates (80+ score)

#### **Achievements**
- **First Step** 🎯 - Upload first certificate (+10 pts)
- **Verified Learner** ✅ - First verified certificate (+25 pts)
- **Knowledge Seeker** 📚 - 5 verified certificates (+50 pts)
- **Master Collector** 🏆 - 10 verified certificates (+100 pts)

#### **Level System**
7 levels based on total points:
1. **Beginner** (0-49 pts)
2. **Novice** (50-99 pts)
3. **Learner** (100-199 pts)
4. **Skilled** (200-349 pts)
5. **Professional** (350-549 pts)
6. **Expert** (550-799 pts)
7. **Master** (800+ pts)

## 📁 File Structure

```
src/
├── utils/
│   ├── certificateVerification.js   # Core verification logic
│   └── gamification.js               # Gamification tracking system
├── components/
│   └── certificates/
│       ├── CertificateUpload.jsx     # Upload & verification UI
│       ├── CertificateUpload.css
│       ├── VerifiedCertificateCard.jsx  # Display component
│       └── VerifiedCertificateCard.css
└── pages/
    └── auth/
        └── SkillProfile.jsx          # Updated with certificate section
```

## 🚀 Usage

### 1. In Onboarding Flow (SkillProfile)

The certificate upload is integrated into the skill profile step:

```jsx
import SkillProfile from './pages/auth/SkillProfile';

// In your onboarding component
<SkillProfile 
  onNext={(data) => {
    // data includes:
    // - education
    // - skills
    // - certificates (array)
    // - certificatePoints (total points earned)
  }}
  onBack={() => {}}
/>
```

### 2. Standalone Certificate Upload

```jsx
import CertificateUpload from './components/certificates/CertificateUpload';

function MyComponent() {
  const handleCertificatesChange = (certificates) => {
    console.log('Updated certificates:', certificates);
    // certificates is an array with verification results
  };

  return (
    <CertificateUpload 
      onCertificatesChange={handleCertificatesChange}
      existingCertificates={[]}
    />
  );
}
```

### 3. Display Verified Certificate

```jsx
import VerifiedCertificateCard from './components/certificates/VerifiedCertificateCard';

function CertificateList() {
  return (
    <div>
      {certificates.map(cert => (
        <VerifiedCertificateCard 
          key={cert.id}
          certificate={cert}
          compact={false}  // Set to true for compact view
        />
      ))}
    </div>
  );
}
```

### 4. Gamification Tracking

```jsx
import { getGamificationTracker } from './utils/gamification';

// Initialize tracker
const tracker = getGamificationTracker(userId);

// Update login streak
tracker.updateStreak();

// Process certificate
tracker.processCertificate(verificationResult);

// Get user profile
const profile = tracker.getProfile();
console.log(profile);
// {
//   points: 150,
//   level: 3,
//   levelInfo: { ... },
//   progress: { percentage: 75, pointsNeeded: 50 },
//   achievements: [...],
//   badges: [...],
//   streak: 5,
//   statistics: { ... }
// }

// Get recent activity
const activity = tracker.getRecentActivity(5);
```

## 🔧 Customization

### Add New Trusted Organizations

Edit `src/utils/certificateVerification.js`:

```javascript
const TRUSTED_ORGANIZATIONS = {
  'Your Organization': { 
    category: 'education', 
    hasVerificationAPI: true, 
    baseScore: 90 
  },
  // ... more organizations
};
```

### Add New Achievements

Edit `src/utils/gamification.js`:

```javascript
export const ACHIEVEMENTS = {
  YOUR_ACHIEVEMENT: {
    id: 'your_achievement',
    name: 'Achievement Name',
    description: 'Description',
    icon: '🎯',
    points: 25,
    color: '#3B82F6'
  },
  // ... more achievements
};
```

### Modify Scoring Weights

In `certificateVerification.js`:

```javascript
// Authenticity + Value weights
result.overallScore = Math.round(
  (result.authenticityScore * 0.6) + (result.valueScore.score * 0.4)
);
```

## 📊 Data Structure

### Certificate Object (After Verification)

```javascript
{
  id: 1234567890,
  file: File,
  fileName: "certificate.jpg",
  fileSize: 123456,
  previewUrl: "blob:...",
  status: "verified", // "pending" | "verified" | "error"
  uploadedAt: "2024-01-01T00:00:00.000Z",
  verifiedAt: "2024-01-01T00:01:00.000Z",
  verificationResult: {
    status: "completed",
    verificationLevel: "verified", // "verified" | "likely-genuine" | "unverified"
    verificationMethod: "API", // "API" | "Visual"
    authenticityScore: 95,
    overallScore: 92,
    organizationTrust: {
      isTrusted: true,
      name: "Google",
      organization: { category: "tech", hasVerificationAPI: true, baseScore: 95 }
    },
    valueScore: {
      score: 88,
      factors: [...]
    },
    visualAuthenticity: {
      score: 95,
      level: "high",
      checks: [...]
    },
    gamification: {
      points: 24,
      badges: [...],
      achievements: [...],
      level: "Silver"
    },
    extractedData: {
      organizationName: "Google",
      certificateId: "CERT-123",
      candidateName: "John Doe",
      issueDate: "2024-01-01",
      courseName: "Cloud Architect",
      hasQRCode: true,
      hasSignature: true,
      hasSeal: true,
      textQuality: 95
    },
    recommendations: [...]
  }
}
```

## 🎨 UI Components

### CertificateUpload Features
- Drag & drop upload area
- Manual certificate details entry
- Real-time verification progress
- Gamification stats display (points, verified count, badges)
- Certificate grid with scores

### VerifiedCertificateCard Features
- Full and compact display modes
- Three-score visualization (Overall, Authenticity, Value)
- Verification status banner
- Rewards earned display
- Expandable verification details
- Authenticity checks breakdown
- Value factors visualization
- Recommendations
- Share and download actions

## 🔐 Security & Privacy

- All verification happens client-side (simulated OCR)
- No certificate images uploaded to server in this implementation
- In production, integrate with actual OCR APIs:
  - **Google Cloud Vision API**
  - **AWS Textract**
  - **Tesseract.js** (client-side)

## 🚀 Production Integration

### Required Updates for Production:

1. **Replace Mock OCR with Real Implementation**
   - Integrate Tesseract.js for client-side OCR
   - Or use cloud services (Google Vision, AWS Textract)

2. **Implement Real API Verification**
   - Create backend endpoints for organization APIs
   - Handle API authentication and rate limiting

3. **Add Backend Storage**
   - Store certificates securely
   - Store verification results
   - Implement blockchain verification for credentials

4. **Enhanced Security**
   - Implement image validation
   - Add virus scanning
   - Encrypt sensitive data

5. **Analytics**
   - Track verification success rates
   - Monitor organization trust levels
   - Analyze gamification engagement

## 📈 Benefits

1. **For Candidates:**
   - Credibility boost through verified certificates
   - Gamified learning experience
   - Profile strength indicators
   - Competitive advantage in job matching

2. **For Employers:**
   - Trust in candidate credentials
   - Reduced verification time
   - Better candidate quality assessment
   - Fraud prevention

3. **For Platform:**
   - Increased user engagement
   - Higher profile completion rates
   - Better job matching accuracy
   - Reduced support burden

## 🎓 Example Workflow

1. User navigates to Onboarding → Skill Profile
2. Clicks "Add Certificates"
3. Uploads certificate file(s)
4. Fills in certificate details (organization, ID, etc.)
5. Clicks "Verify Certificate"
6. System performs verification:
   - Checks if organization is trusted
   - Attempts API verification
   - Performs visual authenticity checks
   - Calculates scores
7. User sees:
   - Verification status
   - Three scores
   - Points earned
   - Badges unlocked
   - Recommendations
8. Certificate is added to profile and wallet
9. Employer sees verified badge on candidate profile

## 🐛 Testing

Mock data is used for demonstration. To test:

1. Upload any image file
2. Enter organization name from trusted list (e.g., "Google", "NPTEL")
3. Add certificate ID (any string)
4. Verify to see full scoring and gamification

## 📝 License

Part of the SkillBridge project.

---

**Built with ❤️ for empowering rural youth in India**
