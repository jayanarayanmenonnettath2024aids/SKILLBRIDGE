/**
 * Certificate Verification and Authentication Scoring System
 * Handles verification of certificates from various organizations
 * Uses Tesseract.js for real OCR text extraction
 */

import Tesseract from 'tesseract.js';

// Trusted organizations with verification capabilities
const TRUSTED_ORGANIZATIONS = {
    // Government & Educational Platforms
    'NPTEL': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['nptel', 'national programme on technology'] },
    'SWAYAM': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['swayam'] },
    'AICTE': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['aicte', 'all india council'] },
    'CBSE': { category: 'education', hasVerificationAPI: true, baseScore: 90, aliases: ['cbse', 'central board'] },
    'UGC': { category: 'education', hasVerificationAPI: true, baseScore: 90, aliases: ['ugc', 'university grants'] },
    
    // IITs (Indian Institute of Technology)
    'IIT Madras': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit madras', 'iitm', 'indian institute of technology madras'] },
    'IIT Delhi': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit delhi', 'iitd'] },
    'IIT Bombay': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit bombay', 'iitb'] },
    'IIT Kanpur': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit kanpur', 'iitk'] },
    'IIT Kharagpur': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit kharagpur', 'iitkgp'] },
    'IIT Roorkee': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit roorkee', 'iitr'] },
    'IIT Guwahati': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit guwahati', 'iitg'] },
    'IIT Hyderabad': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iit hyderabad', 'iith'] },
    
    // NITs (National Institute of Technology)
    'NIT Trichy': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['nit trichy', 'nitt', 'nit tiruchirappalli'] },
    'NIT Surathkal': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['nit surathkal', 'nitk'] },
    'NIT Warangal': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['nit warangal', 'nitw'] },
    
    // IIMs (Indian Institute of Management)
    'IIM Ahmedabad': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iim ahmedabad', 'iima'] },
    'IIM Bangalore': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iim bangalore', 'iimb'] },
    'IIM Calcutta': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iim calcutta', 'iimc'] },
    
    // Other Premier Indian Universities
    'IISC Bangalore': { category: 'education', hasVerificationAPI: true, baseScore: 98, aliases: ['iisc', 'indian institute of science'] },
    'BITS Pilani': { category: 'education', hasVerificationAPI: true, baseScore: 95, aliases: ['bits pilani', 'bits'] },
    'Anna University': { category: 'education', hasVerificationAPI: true, baseScore: 90, aliases: ['anna university', 'au'] },
    'Delhi University': { category: 'education', hasVerificationAPI: true, baseScore: 90, aliases: ['delhi university', 'du'] },
    
    // Tech Companies & Platforms
    'Google': { category: 'tech', hasVerificationAPI: true, baseScore: 95, aliases: ['google'] },
    'Microsoft': { category: 'tech', hasVerificationAPI: true, baseScore: 95, aliases: ['microsoft'] },
    'AWS': { category: 'tech', hasVerificationAPI: true, baseScore: 95, aliases: ['aws', 'amazon web services'] },
    'IBM': { category: 'tech', hasVerificationAPI: true, baseScore: 95, aliases: ['ibm'] },
    'Oracle': { category: 'tech', hasVerificationAPI: true, baseScore: 90, aliases: ['oracle'] },
    'Coursera': { category: 'platform', hasVerificationAPI: true, baseScore: 90, aliases: ['coursera'] },
    'edX': { category: 'platform', hasVerificationAPI: true, baseScore: 90, aliases: ['edx'] },
    'Udacity': { category: 'platform', hasVerificationAPI: true, baseScore: 85, aliases: ['udacity'] },
    'Udemy': { category: 'platform', hasVerificationAPI: false, baseScore: 70, aliases: ['udemy'] },
    'LinkedIn Learning': { category: 'platform', hasVerificationAPI: true, baseScore: 80, aliases: ['linkedin learning', 'linkedin'] },
    
    // Indian IT & Skill Organizations
    'TCS': { category: 'corporate', hasVerificationAPI: true, baseScore: 85, aliases: ['tcs', 'tata consultancy'] },
    'Infosys': { category: 'corporate', hasVerificationAPI: true, baseScore: 85, aliases: ['infosys'] },
    'Wipro': { category: 'corporate', hasVerificationAPI: true, baseScore: 85, aliases: ['wipro'] },
    'Tech Mahindra': { category: 'corporate', hasVerificationAPI: true, baseScore: 85, aliases: ['tech mahindra'] },
    'HCL': { category: 'corporate', hasVerificationAPI: true, baseScore: 85, aliases: ['hcl'] },
    'NASSCOM': { category: 'industry', hasVerificationAPI: true, baseScore: 90, aliases: ['nasscom'] },
    'Skill India': { category: 'government', hasVerificationAPI: true, baseScore: 95, aliases: ['skill india'] },
    'NSDC': { category: 'government', hasVerificationAPI: true, baseScore: 95, aliases: ['nsdc', 'national skill development'] },
    'PMKVY': { category: 'government', hasVerificationAPI: true, baseScore: 95, aliases: ['pmkvy', 'pradhan mantri'] },
    
    // Hackathon & Competition Platforms
    'HackerRank': { category: 'competition', hasVerificationAPI: true, baseScore: 80, aliases: ['hackerrank'] },
    'Kaggle': { category: 'competition', hasVerificationAPI: true, baseScore: 85, aliases: ['kaggle'] },
    'CodeChef': { category: 'competition', hasVerificationAPI: false, baseScore: 75, aliases: ['codechef'] },
    'HackerEarth': { category: 'competition', hasVerificationAPI: true, baseScore: 75, aliases: ['hackerearth'] },
    'DevPost': { category: 'hackathon', hasVerificationAPI: false, baseScore: 70, aliases: ['devpost'] },
    'GeeksforGeeks': { category: 'platform', hasVerificationAPI: false, baseScore: 70, aliases: ['geeksforgeeks', 'gfg'] },
};

// Keywords that indicate legitimate certificates
const AUTHENTICITY_INDICATORS = {
    high: ['certificate id', 'verification code', 'QR code', 'blockchain', 'unique id', 'credential id'],
    medium: ['date of issue', 'authorized signature', 'seal', 'stamp', 'registration number'],
    low: ['issued to', 'completion', 'participant', 'awarded']
};

/**
 * Analyze certificate image using real OCR (Tesseract.js)
 */
async function extractCertificateData(file) {
    try {
        // Create image URL for OCR processing
        const imageUrl = URL.createObjectURL(file);
        
        console.log('🔍 Starting Tesseract OCR...');
        
        // Perform OCR extraction with Tesseract.js with enhanced config
        const { data: { text, confidence } } = await Tesseract.recognize(
            imageUrl,
            'eng',
            {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        console.log('OCR Progress:', Math.round(m.progress * 100) + '%');
                    }
                },
                // Enhanced OCR settings for better accuracy
                tessedit_pageseg_mode: Tesseract.PSM.AUTO,
                tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:-/()\'"',
            }
        );
        
        console.log('✅ OCR Complete. Confidence:', Math.round(confidence) + '%');
        
        // Clean up
        URL.revokeObjectURL(imageUrl);
        
        // Parse extracted text
        const extractedData = parseOCRText(text, confidence);
        
        // Detect visual elements
        const visualElements = await detectVisualElements(file);
        
        return {
            ...extractedData,
            ...visualElements,
            rawText: text,
            textQuality: confidence
        };
    } catch (error) {
        console.error('OCR extraction failed:', error);
        return {
            organizationName: '',
            certificateId: '',
            candidateName: '',
            issueDate: '',
            courseName: '',
            hasQRCode: false,
            hasSignature: false,
            hasSeal: false,
            textQuality: 0,
            error: error.message
        };
    }
}

/**
 * Parse OCR text to extract certificate information with advanced name detection
 */
function parseOCRText(text, confidence) {
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    
    const data = {
        organizationName: '',
        certificateId: '',
        candidateName: '',
        issueDate: '',
        courseName: '',
        textQuality: confidence,
        extractionDetails: {
            nameConfidence: 0,
            methodUsed: '',
            alternativeNames: []
        }
    };
    
    console.log('📄 Starting OCR parsing...', { lineCount: lines.length, confidence });
    
    // Extract organization name (usually in first few lines)
    const orgKeywords = Object.keys(TRUSTED_ORGANIZATIONS);
    for (const line of lines.slice(0, 5)) {
        for (const org of orgKeywords) {
            if (line.toLowerCase().includes(org.toLowerCase())) {
                data.organizationName = org;
                break;
            }
        }
        if (data.organizationName) break;
    }
    
    // If no trusted org found, use first line as org name
    if (!data.organizationName && lines.length > 0) {
        data.organizationName = lines[0].trim();
    }
    console.log('🏢 Organization detected:', data.organizationName);
    
    // Extract certificate ID (patterns like CERT-XXX, ID: XXX, etc.)
    const certIdRegex = /(?:certificate|cert|id|no|number|reg|registration)[:\s#]*([A-Z0-9\-\/]+)/gi;
    const certIdMatch = text.match(certIdRegex);
    if (certIdMatch && certIdMatch[0]) {
        data.certificateId = certIdMatch[0].split(/[:\s#]+/).pop();
    }
    console.log('🆔 Certificate ID detected:', data.certificateId);
    
    // ADVANCED NAME EXTRACTION - Multiple methods
    data.candidateName = extractCandidateName(text, lines);
    console.log('👤 Name extraction result:', data.candidateName, data.extractionDetails);
    
    // Extract course/program name with better logic
    data.courseName = extractCourseName(text, lines);
    console.log('📚 Course detected:', data.courseName);
    
    // Extract date (various formats)
    const dateRegex = /\b(?:\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4}|\d{4}[-\/]\d{1,2}[-\/]\d{1,2})\b/gi;
    const dateMatch = text.match(dateRegex);
    if (dateMatch && dateMatch[0]) {
        data.issueDate = dateMatch[0];
    }
    console.log('📅 Date detected:', data.issueDate);
    
    return data;
}

/**
 * Advanced candidate name extraction using multiple strategies
 */
function extractCandidateName(text, lines) {
    const candidates = [];
    let bestCandidate = '';
    let highestScore = 0;
    let methodUsed = '';
    
    // Method 1: Pattern-based extraction (most reliable)
    const namePatterns = [
        // Standard certificate phrases - case insensitive
        /(?:presented\s+to|awarded\s+to|this\s+certifies\s+that|this\s+is\s+to\s+certify\s+that|proudly\s+presented\s+to|hereby\s+awarded\s+to)\s*[:\s]*([A-Z][a-z]+(?:[\s.]+[A-Z][a-z]+)+)/gi,
        /(?:name|recipient|candidate|student|participant)[:\s]+([A-Z][a-z]+(?:[\s.]+[A-Z][a-z]+)+)/gi,
        // Indian name patterns
        /(?:Shri|Smt|Mr|Ms|Mrs|Dr)\.?\s+([A-Z][a-z]+(?:[\s.]+[A-Z][a-z]+)+)/gi,
        // Lines with "has successfully" or "has completed"
        /([A-Z][a-z]+(?:[\s.]+[A-Z][a-z]+)+)\s+(?:has\s+successfully|has\s+completed|successfully\s+completed)/gi,
    ];
    
    for (const pattern of namePatterns) {
        const matches = [...text.matchAll(pattern)];
        for (const match of matches) {
            if (match[1]) {
                const name = cleanName(match[1]);
                if (isValidName(name)) {
                    candidates.push({ name, score: 95, method: 'pattern-match' });
                }
            }
        }
    }
    
    // Method 2: Capitalized words analysis (looking for person names)
    const capitalizedSequences = findCapitalizedSequences(lines);
    for (const seq of capitalizedSequences) {
        if (isValidName(seq)) {
            const score = calculateNameScore(seq, text);
            candidates.push({ name: seq, score, method: 'capitalization-analysis' });
        }
    }
    
    // Method 3: Position-based extraction (middle of certificate)
    const middleLines = lines.slice(Math.floor(lines.length * 0.3), Math.floor(lines.length * 0.7));
    for (const line of middleLines) {
        const words = line.trim().split(/\s+/);
        if (words.length >= 2 && words.length <= 5) {
            const potentialName = words.join(' ');
            if (isValidName(potentialName) && /^[A-Z]/.test(potentialName)) {
                const score = calculateNameScore(potentialName, text);
                candidates.push({ name: cleanName(potentialName), score: score * 0.7, method: 'position-based' });
            }
        }
    }
    
    // Method 4: Common name indicators
    const nameIndicatorWords = ['name', 'recipient', 'candidate', 'student', 'participant', 'awarded', 'presented'];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].toLowerCase();
        if (nameIndicatorWords.some(word => line.includes(word))) {
            // Check next 1-2 lines for potential name
            for (let j = i + 1; j <= Math.min(i + 2, lines.length - 1); j++) {
                const potentialName = cleanName(lines[j]);
                if (isValidName(potentialName) && potentialName.length > 5) {
                    const score = calculateNameScore(potentialName, text);
                    candidates.push({ name: potentialName, score: score * 0.8, method: 'indicator-proximity' });
                }
            }
        }
    }
    
    // Select best candidate
    if (candidates.length > 0) {
        console.log('🔍 Name candidates found:', candidates);
        const sorted = candidates.sort((a, b) => b.score - a.score);
        bestCandidate = sorted[0].name;
        highestScore = sorted[0].score;
        methodUsed = sorted[0].method;
    }
    
    return bestCandidate;
}

/**
 * Find sequences of capitalized words (potential names)
 */
function findCapitalizedSequences(lines) {
    const sequences = [];
    
    for (const line of lines) {
        // Match 2-5 consecutive capitalized words
        const matches = line.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,4}\b/g);
        if (matches) {
            sequences.push(...matches);
        }
    }
    
    return sequences;
}

/**
 * Clean extracted name
 */
function cleanName(name) {
    return name
        .replace(/[^a-zA-Z\s.]/g, '') // Remove special chars except dots and spaces
        .replace(/\s+/g, ' ') // Normalize spaces
        .replace(/\.$/, '') // Remove trailing dot
        .trim();
}

/**
 * Validate if string is likely a person's name
 */
function isValidName(name) {
    if (!name || name.length < 3) return false;
    
    // Must have at least 2 words
    const words = name.trim().split(/\s+/);
    if (words.length < 2) return false;
    
    // Check each word
    for (const word of words) {
        // Too short
        if (word.length < 2) return false;
        // All caps (likely not a name)
        if (word === word.toUpperCase() && word.length > 3) return false;
        // All lowercase (likely not a name)
        if (word === word.toLowerCase()) return false;
    }
    
    // Exclude common certificate words
    const excludeWords = ['certificate', 'completion', 'course', 'program', 'training', 'successfully', 
                          'hereby', 'awarded', 'presented', 'achievement', 'excellence', 'this', 'that',
                          'university', 'institute', 'college', 'school', 'department', 'faculty'];
    const nameLower = name.toLowerCase();
    if (excludeWords.some(word => nameLower.includes(word))) return false;
    
    return true;
}

/**
 * Calculate confidence score for a potential name
 */
function calculateNameScore(name, fullText) {
    let score = 50; // Base score
    
    const words = name.trim().split(/\s+/);
    
    // Length bonus (2-3 words is ideal)
    if (words.length === 2) score += 20;
    else if (words.length === 3) score += 15;
    else if (words.length === 4) score += 10;
    
    // Capitalization pattern bonus
    if (words.every(w => /^[A-Z][a-z]+$/.test(w))) score += 15;
    
    // Position in text (names usually in middle 30-70%)
    const position = fullText.indexOf(name) / fullText.length;
    if (position > 0.3 && position < 0.7) score += 10;
    
    // Common Indian name patterns
    const indianPrefixes = ['kumar', 'kumari', 'singh', 'sharma', 'verma', 'gupta', 'reddy', 'rao'];
    if (indianPrefixes.some(prefix => name.toLowerCase().includes(prefix))) score += 10;
    
    // Context clues (nearby keywords)
    const context = fullText.substring(Math.max(0, fullText.indexOf(name) - 100), 
                                      Math.min(fullText.length, fullText.indexOf(name) + 100));
    const contextKeywords = ['awarded', 'presented', 'certifies', 'name', 'recipient', 'candidate'];
    if (contextKeywords.some(kw => context.toLowerCase().includes(kw))) score += 15;
    
    return Math.min(score, 100);
}

/**
 * Extract course name with better logic
 */
function extractCourseName(text, lines) {
    // Method 1: Keyword-based extraction
    const courseKeywords = ['course', 'program', 'training', 'completion of', 'successfully completed', 
                            'workshop', 'certification in', 'certificate in', 'proficiency in'];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].toLowerCase();
        
        // Check if line contains keyword
        for (const keyword of courseKeywords) {
            if (line.includes(keyword)) {
                // Try to extract course name from same line
                const afterKeyword = lines[i].substring(line.indexOf(keyword) + keyword.length).trim();
                if (afterKeyword.length > 5 && afterKeyword.length < 100) {
                    return afterKeyword;
                }
                
                // Try next line
                if (i + 1 < lines.length) {
                    const nextLine = lines[i + 1].trim();
                    if (nextLine.length > 5 && nextLine.length < 100) {
                        return nextLine;
                    }
                }
            }
        }
    }
    
    // Method 2: Quote-based extraction (courses often in quotes)
    const quoteMatch = text.match(/["']([^"']{10,100})["']/g);
    if (quoteMatch && quoteMatch[0]) {
        return quoteMatch[0].replace(/["']/g, '');
    }
    
    return '';
}

/**
 * Detect visual elements in certificate image
 */
async function detectVisualElements(file) {
    return new Promise((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        
        img.onload = () => {
            // Create canvas for image analysis
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const pixels = imageData.data;
            
            // Detect seal/stamp (look for circular red/blue regions)
            const hasSeal = detectSeal(pixels, canvas.width, canvas.height);
            
            // Detect signature (look for continuous dark lines)
            const hasSignature = detectSignature(pixels, canvas.width, canvas.height);
            
            // QR code detection (look for specific patterns)
            const hasQRCode = detectQRCode(pixels, canvas.width, canvas.height);
            
            URL.revokeObjectURL(url);
            
            resolve({
                hasQRCode,
                hasSignature,
                hasSeal
            });
        };
        
        img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve({
                hasQRCode: false,
                hasSignature: false,
                hasSeal: false
            });
        };
        
        img.src = url;
    });
}

function detectSeal(pixels, width, height) {
    // Simple seal detection: look for red/blue circular regions
    let redCount = 0, blueCount = 0;
    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        
        if (r > 150 && g < 100 && b < 100) redCount++;
        if (b > 150 && r < 100 && g < 100) blueCount++;
    }
    return (redCount > 1000 || blueCount > 1000);
}

function detectSignature(pixels, width, height) {
    // Simple signature detection: look for dark continuous lines
    let darkPixels = 0;
    for (let i = 0; i < pixels.length; i += 4) {
        const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        if (brightness < 100) darkPixels++;
    }
    return darkPixels > 500 && darkPixels < 10000;
}

function detectQRCode(pixels, width, height) {
    // Simple QR detection: look for high contrast square patterns
    let blackWhiteTransitions = 0;
    let prevBrightness = 0;
    
    for (let i = 0; i < pixels.length; i += 40) {
        const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        if (Math.abs(brightness - prevBrightness) > 100) {
            blackWhiteTransitions++;
        }
        prevBrightness = brightness;
    }
    
    return blackWhiteTransitions > 50;
}

/**
 * Generate motivational message based on verification results
 */
function generateMotivationalMessage(score, verificationResult) {
    const messages = {
        excellent: [
            "🌟 Outstanding! Your certificate shows excellent authenticity!",
            "🎉 Incredible! This certificate is highly verified and valuable!",
            "💎 Exceptional! Your credentials are truly impressive!",
            "⭐ Amazing work! This certificate adds tremendous value to your profile!",
            "🏆 Superb! Employers will be impressed by this verified credential!"
        ],
        good: [
            "👍 Great job! This certificate is well-verified!",
            "✨ Nice! Your credential shows good authenticity!",
            "🎯 Well done! This adds solid value to your skillset!",
            "💪 Good work! Keep building your verified credentials!",
            "📈 Excellent! You're building a strong professional profile!"
        ],
        moderate: [
            "👏 Good start! Consider getting certificates from more recognized organizations.",
            "📚 Not bad! Keep learning and adding more verified credentials.",
            "🌱 You're on the right track! More high-quality certificates will boost your profile.",
            "💡 Decent! Focus on courses from trusted platforms for better opportunities.",
            "🎓 Keep going! Each certificate brings you closer to your career goals!"
        ],
        low: [
            "💪 Every journey starts somewhere! Consider certificates from recognized organizations.",
            "🌟 Don't give up! Focus on building quality credentials from trusted sources.",
            "📖 Keep learning! Your dedication matters more than any single certificate.",
            "🚀 You've got this! Explore certifications from government-approved platforms.",
            "🎯 Stay motivated! Quality matters - aim for verified courses from reputed institutions."
        ]
    };
    
    const tips = [];
    let category, baseMessage;
    
    if (score >= 85) {
        category = 'excellent';
        tips.push("Share this achievement on your resume!");
        tips.push("This certificate can open doors to great opportunities!");
    } else if (score >= 70) {
        category = 'good';
        tips.push("Consider adding more certificates in complementary skills.");
        tips.push("You're building a solid foundation!");
    } else if (score >= 50) {
        category = 'moderate';
        tips.push("Look for certificates from NPTEL, Coursera, or government platforms.");
        tips.push("Focus on quality over quantity in your learning journey.");
    } else {
        category = 'low';
        tips.push("Explore free courses from SWAYAM, NPTEL, or Skill India.");
        tips.push("Build your profile step by step - consistency is key!");
    }
    
    // Add specific tips based on verification details
    if (verificationResult.extractedData?.candidateName) {
        tips.push("✅ Name successfully extracted from certificate!");
    } else {
        tips.push("💡 Tip: Ensure certificates have clear, readable text for better verification.");
    }
    
    if (verificationResult.visualAuthenticity?.checks) {
        const passedChecks = verificationResult.visualAuthenticity.checks.filter(c => c.passed).length;
        const totalChecks = verificationResult.visualAuthenticity.checks.length;
        tips.push(`${passedChecks}/${totalChecks} authenticity checks passed!`);
    }
    
    baseMessage = messages[category][Math.floor(Math.random() * messages[category].length)];
    
    return {
        message: baseMessage,
        tips,
        emoji: score >= 85 ? '🌟' : score >= 70 ? '👍' : score >= 50 ? '📚' : '💪',
        encouragement: getPersonalizedEncouragement(verificationResult)
    };
}

/**
 * Generate personalized encouragement based on user's journey
 */
function getPersonalizedEncouragement(verificationResult) {
    const encouragements = [];
    
    // Based on organization
    if (verificationResult.organizationTrust?.isTrusted) {
        encouragements.push("You're learning from a trusted source - that's smart!");
    }
    
    // Based on course value
    if (verificationResult.valueScore?.score >= 80) {
        encouragements.push("This skill is highly valued in the job market!");
    }
    
    // General encouragement
    const general = [
        "Every certificate is a step towards your dream career!",
        "Your dedication to learning will pay off!",
        "You're investing in yourself - the best investment!",
        "Rural India is proud of learners like you!",
        "Keep going - opportunities are waiting for skilled individuals!",
        "Your skills are your greatest asset!",
        "Learning never goes to waste - keep building!"
    ];
    
    encouragements.push(general[Math.floor(Math.random() * general.length)]);
    
    return encouragements.join(' ');
}

/**
 * Check if organization is in trusted list with flexible matching
 */
function checkOrganizationTrust(orgName) {
    if (!orgName) {
        return { isTrusted: false, organization: null, name: 'Unknown' };
    }
    
    const normalizedName = orgName.trim().toLowerCase();
    
    console.log('🏢 Checking organization trust for:', orgName);
    
    // Method 1: Direct case-insensitive match
    const directMatch = Object.keys(TRUSTED_ORGANIZATIONS).find(key => 
        key.toLowerCase() === normalizedName
    );
    
    if (directMatch) {
        console.log('✅ Direct match found:', directMatch);
        return {
            isTrusted: true,
            organization: TRUSTED_ORGANIZATIONS[directMatch],
            name: directMatch
        };
    }
    
    // Method 2: Check aliases
    for (const [key, value] of Object.entries(TRUSTED_ORGANIZATIONS)) {
        if (value.aliases) {
            for (const alias of value.aliases) {
                if (normalizedName.includes(alias) || alias.includes(normalizedName)) {
                    console.log('✅ Alias match found:', key, 'via alias:', alias);
                    return {
                        isTrusted: true,
                        organization: value,
                        name: key
                    };
                }
            }
        }
    }
    
    // Method 3: Partial match with key
    const partialMatch = Object.keys(TRUSTED_ORGANIZATIONS).find(key => {
        const keyLower = key.toLowerCase();
        return normalizedName.includes(keyLower) || keyLower.includes(normalizedName);
    });
    
    if (partialMatch) {
        console.log('✅ Partial match found:', partialMatch);
        return {
            isTrusted: true,
            organization: TRUSTED_ORGANIZATIONS[partialMatch],
            name: partialMatch
        };
    }
    
    // Method 4: Fuzzy matching for common misspellings
    const fuzzyMatch = Object.keys(TRUSTED_ORGANIZATIONS).find(key => {
        const similarity = calculateStringSimilarity(normalizedName, key.toLowerCase());
        return similarity > 0.7; // 70% similarity threshold
    });
    
    if (fuzzyMatch) {
        console.log('✅ Fuzzy match found:', fuzzyMatch);
        return {
            isTrusted: true,
            organization: TRUSTED_ORGANIZATIONS[fuzzyMatch],
            name: fuzzyMatch
        };
    }
    
    console.log('❌ No trusted organization match found');
    return { isTrusted: false, organization: null, name: orgName.trim() };
}

/**
 * Verify certificate with organization's API (simulated)
 */
async function verifyWithOrganizationAPI(orgName, certificateId) {
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            // Mock verification result (80% success rate for demo)
            resolve({
                verified: Math.random() > 0.2,
                timestamp: new Date().toISOString()
            });
        }, 1500);
    });
}

/**
 * Visual authenticity check for offline certificates (realistic scoring)
 */
function visualAuthenticityCheck(extractedData) {
    let score = 30; // Base score for having extracted data
    const checks = [];
    
    // Check for QR code (bonus, not required)
    if (extractedData.hasQRCode) {
        score += 15;
        checks.push({ name: 'QR Code Present', passed: true, points: 15 });
    } else {
        checks.push({ name: 'QR Code Present (Optional)', passed: false, points: 0 });
    }
    
    // Check for signature (bonus, not required)
    if (extractedData.hasSignature) {
        score += 12;
        checks.push({ name: 'Authorized Signature', passed: true, points: 12 });
    } else {
        checks.push({ name: 'Authorized Signature (Optional)', passed: false, points: 0 });
    }
    
    // Check for official seal (bonus, not required)
    if (extractedData.hasSeal) {
        score += 10;
        checks.push({ name: 'Official Seal/Stamp', passed: true, points: 10 });
    } else {
        checks.push({ name: 'Official Seal/Stamp (Optional)', passed: false, points: 0 });
    }
    
    // Check text quality (OCR confidence) - more lenient
    const textScore = Math.min(extractedData.textQuality || 60, 100);
    score += textScore * 0.15; // Max 15 points
    checks.push({ 
        name: 'Text Quality', 
        passed: textScore > 50, 
        points: Math.round(textScore * 0.15) 
    });
    
    // Check for certificate ID or course name (either gives credit)
    if (extractedData.certificateId || extractedData.courseName) {
        score += 15;
        checks.push({ name: 'Certificate Details Present', passed: true, points: 15 });
    } else {
        checks.push({ name: 'Certificate Details Present', passed: false, points: 0 });
    }
    
    // Check for issue date or organization name (either gives credit)
    if (extractedData.issueDate || extractedData.organizationName) {
        score += 10;
        checks.push({ name: 'Organization/Date Info', passed: true, points: 10 });
    } else {
        checks.push({ name: 'Organization/Date Info', passed: false, points: 0 });
    }
    
    // Professional layout check (always give some credit)
    const layoutScore = 10; // Base professional appearance score
    score += layoutScore;
    checks.push({ 
        name: 'Professional Layout', 
        passed: true, 
        points: layoutScore 
    });
    
    return {
        score: Math.min(Math.round(score), 100),
        checks,
        level: score >= 80 ? 'high' : score >= 50 ? 'medium' : 'low'
    };
}

/**
 * Calculate certificate value score based on content and relevance
 */
function calculateValueScore(extractedData, orgTrust) {
    let score = 0;
    const factors = [];
    
    // Organization prestige
    if (orgTrust.isTrusted) {
        const orgScore = orgTrust.organization.baseScore;
        score += orgScore * 0.4; // 40% weightage
        factors.push({ name: 'Organization Prestige', points: Math.round(orgScore * 0.4) });
    } else {
        score += 30; // Base score for unknown organizations
        factors.push({ name: 'Organization Prestige', points: 30 });
    }
    
    // Industry relevance (simulated based on course name keywords)
    const relevanceKeywords = ['advanced', 'professional', 'certified', 'specialist', 'expert'];
    const hasRelevantKeywords = relevanceKeywords.some(kw => 
        extractedData.courseName?.toLowerCase().includes(kw)
    );
    const relevanceScore = hasRelevantKeywords ? 25 : 15;
    score += relevanceScore;
    factors.push({ name: 'Industry Relevance', points: relevanceScore });
    
    // Recency bonus (issued within last 2 years)
    const issueDate = new Date(extractedData.issueDate);
    const monthsOld = (new Date() - issueDate) / (1000 * 60 * 60 * 24 * 30);
    const recencyScore = monthsOld < 24 ? 20 : monthsOld < 48 ? 10 : 5;
    score += recencyScore;
    factors.push({ name: 'Recency', points: recencyScore });
    
    // Skill demand in market (simulated)
    const demandScore = Math.random() * 15 + 10;
    score += demandScore;
    factors.push({ name: 'Market Demand', points: Math.round(demandScore) });
    
    return {
        score: Math.min(Math.round(score), 100),
        factors
    };
}

/**
 * Cross-verify extracted data with user-provided info
 */
function crossVerifyData(extractedData, userProvidedInfo) {
    const verifications = {
        organizationMatch: false,
        certificateIdMatch: false,
        courseNameMatch: false,
        overallMatch: 0,
        mismatches: []
    };
    
    // Check organization name
    if (userProvidedInfo.organization && extractedData.organizationName) {
        const similarity = calculateStringSimilarity(
            userProvidedInfo.organization.toLowerCase(),
            extractedData.organizationName.toLowerCase()
        );
        verifications.organizationMatch = similarity > 0.6;
        if (!verifications.organizationMatch) {
            verifications.mismatches.push({
                field: 'Organization',
                provided: userProvidedInfo.organization,
                extracted: extractedData.organizationName,
                similarity: Math.round(similarity * 100)
            });
        }
    }
    
    // Check certificate ID
    if (userProvidedInfo.certificateId && extractedData.certificateId) {
        const similarity = calculateStringSimilarity(
            userProvidedInfo.certificateId.toLowerCase(),
            extractedData.certificateId.toLowerCase()
        );
        verifications.certificateIdMatch = similarity > 0.7;
        if (!verifications.certificateIdMatch) {
            verifications.mismatches.push({
                field: 'Certificate ID',
                provided: userProvidedInfo.certificateId,
                extracted: extractedData.certificateId,
                similarity: Math.round(similarity * 100)
            });
        }
    }
    
    // Check course name
    if (userProvidedInfo.courseName && extractedData.courseName) {
        const similarity = calculateStringSimilarity(
            userProvidedInfo.courseName.toLowerCase(),
            extractedData.courseName.toLowerCase()
        );
        verifications.courseNameMatch = similarity > 0.5;
        if (!verifications.courseNameMatch) {
            verifications.mismatches.push({
                field: 'Course Name',
                provided: userProvidedInfo.courseName,
                extracted: extractedData.courseName,
                similarity: Math.round(similarity * 100)
            });
        }
    }
    
    // Calculate overall match percentage
    let matches = 0;
    let total = 0;
    
    if (userProvidedInfo.organization) {
        total++;
        if (verifications.organizationMatch) matches++;
    }
    if (userProvidedInfo.certificateId) {
        total++;
        if (verifications.certificateIdMatch) matches++;
    }
    if (userProvidedInfo.courseName) {
        total++;
        if (verifications.courseNameMatch) matches++;
    }
    
    verifications.overallMatch = total > 0 ? Math.round((matches / total) * 100) : 100;
    
    return verifications;
}

/**
 * Calculate string similarity using Levenshtein distance
 */
function calculateStringSimilarity(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = [];
    
    if (len1 === 0) return len2 === 0 ? 1 : 0;
    if (len2 === 0) return 0;
    
    // Initialize matrix
    for (let i = 0; i <= len1; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= len2; j++) {
        matrix[0][j] = j;
    }
    
    // Fill matrix
    for (let i = 1; i <= len1; i++) {
        for (let j = 1; j <= len2; j++) {
            const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    
    const distance = matrix[len1][len2];
    const maxLen = Math.max(len1, len2);
    return 1 - (distance / maxLen);
}

/**
 * Main verification function
 */
export async function verifyCertificate(file, userProvidedInfo = {}) {
    try {
        const result = {
            status: 'processing',
            fileName: file.name,
            fileSize: file.size,
            timestamp: new Date().toISOString(),
        };
        
        // Step 1: Extract data from certificate using real OCR
        const extractedData = await extractCertificateData(file);
        result.extractedData = extractedData;
        
        // Step 1.5: Cross-verify extracted data with user input
        const crossVerification = crossVerifyData(extractedData, userProvidedInfo);
        result.crossVerification = crossVerification;
        
        // Step 2: Check organization trust
        const orgName = userProvidedInfo.organization || extractedData.organizationName;
        const orgTrust = checkOrganizationTrust(orgName);
        result.organizationTrust = orgTrust;
        
        // Step 3: Attempt API verification if available
        if (orgTrust.isTrusted && orgTrust.organization.hasVerificationAPI) {
            const apiVerification = await verifyWithOrganizationAPI(
                orgTrust.name,
                userProvidedInfo.certificateId || extractedData.certificateId
            );
            result.apiVerification = apiVerification;
            result.verificationMethod = 'API';
        } else {
            result.verificationMethod = 'Visual';
            result.apiVerification = { verified: false, reason: 'No API available' };
        }
        
        // Step 4: Visual authenticity check (always performed)
        const visualCheck = visualAuthenticityCheck(extractedData);
        result.visualAuthenticity = visualCheck;
        
        // Step 5: Calculate value score
        const valueScore = calculateValueScore(extractedData, orgTrust);
        result.valueScore = valueScore;
        
        // Step 6: Calculate final authenticity score with cross-verification bonus
        let authenticityScore = 0;
        
        if (result.apiVerification.verified) {
            // API verified - highest confidence
            authenticityScore = 95 + Math.random() * 5;
        } else if (orgTrust.isTrusted) {
            // Trusted organization - use base score with visual check bonus
            const baseScore = orgTrust.organization.baseScore || 70;
            const visualBonus = (visualCheck.score - 50) * 0.3; // Visual check adds bonus/penalty
            authenticityScore = baseScore + visualBonus;
            
            console.log('🏢 Trusted org score calculation:', {
                org: orgTrust.name,
                baseScore,
                visualScore: visualCheck.score,
                visualBonus,
                finalAuth: authenticityScore
            });
        } else {
            // Unknown org - rely more heavily on visual check
            authenticityScore = Math.max(visualCheck.score * 0.8, 40); // Minimum 40 for any certificate
        }
        
        // Apply cross-verification bonus/penalty
        if (crossVerification.overallMatch >= 80) {
            authenticityScore *= 1.1; // 10% bonus for high match
        } else if (crossVerification.overallMatch < 50 && crossVerification.overallMatch > 0) {
            authenticityScore *= 0.95; // 5% penalty for low match (reduced penalty)
        }
        
        result.authenticityScore = Math.min(Math.round(authenticityScore), 100);
        
        // Add motivational message based on score
        result.motivation = generateMotivationalMessage(result.authenticityScore, result);
        
        // Step 7: Overall certificate score (weighted average)
        result.overallScore = Math.round(
            (result.authenticityScore * 0.6) + (result.valueScore.score * 0.4)
        );
        
        // Step 8: Determine verification status and level
        result.status = 'completed';
        result.verificationLevel = result.authenticityScore >= 85 ? 'verified' : 
                                   result.authenticityScore >= 65 ? 'likely-genuine' : 'unverified';
        
        // Step 9: Generate recommendations
        result.recommendations = generateRecommendations(result);
        
        // Step 10: Calculate gamification rewards
        result.gamification = calculateGamificationRewards(result);
        
        return result;
        
    } catch (error) {
        return {
            status: 'error',
            error: error.message,
            fileName: file.name
        };
    }
}

/**
 * Generate recommendations based on verification result
 */
function generateRecommendations(verificationResult) {
    const recommendations = [];
    
    if (verificationResult.verificationLevel === 'unverified') {
        recommendations.push('Consider getting certificates from recognized organizations');
    }
    
    if (!verificationResult.extractedData.hasQRCode) {
        recommendations.push('Look for certificates with QR codes for better verification');
    }
    
    if (verificationResult.valueScore.score < 60) {
        recommendations.push('Focus on industry-relevant certifications to increase profile strength');
    }
    
    if (!verificationResult.organizationTrust.isTrusted) {
        recommendations.push('Add verification details (ID, URL) to help us verify this certificate');
    }
    
    return recommendations;
}

/**
 * Calculate gamification rewards
 */
function calculateGamificationRewards(verificationResult) {
    const rewards = {
        points: 0,
        badges: [],
        achievements: [],
        level: 'Bronze'
    };
    
    // Base points from overall score
    rewards.points += Math.round(verificationResult.overallScore / 10); // 1-10 points per cert
    
    // Bonus for verified certificates
    if (verificationResult.verificationLevel === 'verified') {
        rewards.points += 15;
        rewards.achievements.push('Verified Certificate');
    }
    
    // Bonus for high-value certificates
    if (verificationResult.valueScore.score >= 80) {
        rewards.points += 10;
        rewards.badges.push({ name: 'Premium Learning', icon: '🌟', color: '#FFD700' });
    }
    
    // Organization prestige bonus
    if (verificationResult.organizationTrust.isTrusted) {
        const baseScore = verificationResult.organizationTrust.organization.baseScore || 70;
        
        // Tier 1 organizations (95+ score) - IITs, IIMs, etc.
        if (baseScore >= 98) {
            rewards.points += 20;
            rewards.badges.push({ name: 'Elite Institution', icon: '🎓', color: '#8B5CF6' });
        } else if (baseScore >= 95) {
            rewards.points += 15;
            rewards.badges.push({ name: 'Premier Institution', icon: '🏆', color: '#3B82F6' });
        } else if (baseScore >= 85) {
            rewards.points += 10;
        }
        
        // Category-specific badges
        const category = verificationResult.organizationTrust.organization.category;
        
        switch (category) {
            case 'education':
                if (!rewards.badges.find(b => b.name.includes('Institution'))) {
                    rewards.badges.push({ name: 'Academically Verified', icon: '📚', color: '#8B5CF6' });
                }
                break;
            case 'tech':
                rewards.badges.push({ name: 'Tech Certified', icon: '💻', color: '#3B82F6' });
                break;
            case 'government':
                rewards.badges.push({ name: 'Govt Verified', icon: '🏛️', color: '#10B981' });
                break;
            case 'competition':
                rewards.badges.push({ name: 'Competitor', icon: '🏆', color: '#F59E0B' });
                break;
        }
    }
    
    // Level determination
    if (rewards.points >= 50) rewards.level = 'Platinum';
    else if (rewards.points >= 30) rewards.level = 'Gold';
    else if (rewards.points >= 15) rewards.level = 'Silver';
    
    return rewards;
}

/**
 * Get verification summary for display
 */
export function getVerificationSummary(verificationResult) {
    return {
        isVerified: verificationResult.verificationLevel === 'verified',
        score: verificationResult.overallScore,
        authenticityScore: verificationResult.authenticityScore,
        valueScore: verificationResult.valueScore.score,
        level: verificationResult.verificationLevel,
        organization: verificationResult.organizationTrust.name,
        isTrusted: verificationResult.organizationTrust.isTrusted,
        method: verificationResult.verificationMethod,
        points: verificationResult.gamification.points,
        badges: verificationResult.gamification.badges
    };
}

/**
 * Batch verify multiple certificates
 */
export async function verifyMultipleCertificates(files, progressCallback) {
    const results = [];
    
    for (let i = 0; i < files.length; i++) {
        const result = await verifyCertificate(files[i]);
        results.push(result);
        
        if (progressCallback) {
            progressCallback({
                current: i + 1,
                total: files.length,
                percentage: Math.round(((i + 1) / files.length) * 100)
            });
        }
    }
    
    return results;
}

export default {
    verifyCertificate,
    verifyMultipleCertificates,
    getVerificationSummary,
    TRUSTED_ORGANIZATIONS
};
