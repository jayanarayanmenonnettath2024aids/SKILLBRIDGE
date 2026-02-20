/**
 * Gamification System for SkillBridge
 * Tracks user points, badges, achievements, and levels
 */

// Achievement definitions
export const ACHIEVEMENTS = {
    // Certificate-based
    FIRST_CERTIFICATE: {
        id: 'first_certificate',
        name: 'First Step',
        description: 'Upload your first certificate',
        icon: '🎯',
        points: 10,
        color: '#3B82F6'
    },
    VERIFIED_CERTIFICATE: {
        id: 'verified_certificate',
        name: 'Verified Learner',
        description: 'Get your first certificate verified',
        icon: '✅',
        points: 25,
        color: '#10B981'
    },
    FIVE_CERTIFICATES: {
        id: 'five_certificates',
        name: 'Knowledge Seeker',
        description: 'Upload 5 verified certificates',
        icon: '📚',
        points: 50,
        color: '#F59E0B'
    },
    TEN_CERTIFICATES: {
        id: 'ten_certificates',
        name: 'Master Collector',
        description: 'Upload 10 verified certificates',
        icon: '🏆',
        points: 100,
        color: '#EF4444'
    },
    
    // Learning-based
    COMPLETE_PROFILE: {
        id: 'complete_profile',
        name: 'Profile Complete',
        description: 'Fill out all profile sections',
        icon: '👤',
        points: 20,
        color: '#8B5CF6'
    },
    FIRST_COURSE: {
        id: 'first_course',
        name: 'Learning Journey Begins',
        description: 'Complete your first course',
        icon: '🎓',
        points: 30,
        color: '#06B6D4'
    },
    
    // Job-related
    FIRST_APPLICATION: {
        id: 'first_application',
        name: 'Job Hunter',
        description: 'Apply to your first job',
        icon: '💼',
        points: 15,
        color: '#14B8A6'
    },
    HIGH_MATCH: {
        id: 'high_match',
        name: 'Perfect Fit',
        description: 'Achieve 90%+ match score',
        icon: '🎯',
        points: 35,
        color: '#F97316'
    },
    
    // Social/Engagement
    SHARE_PROFILE: {
        id: 'share_profile',
        name: 'Brand Builder',
        description: 'Share your profile via QR code',
        icon: '📱',
        points: 10,
        color: '#EC4899'
    },
    WEEK_STREAK: {
        id: 'week_streak',
        name: '7-Day Streak',
        description: 'Log in for 7 consecutive days',
        icon: '🔥',
        points: 40,
        color: '#EF4444'
    },
    
    // New Achievements - Verification Quality
    PERFECT_MATCH: {
        id: 'perfect_match',
        name: 'Perfect Match',
        description: 'Certificate data matches 100% with manual entry',
        icon: '💯',
        points: 50,
        color: '#10B981'
    },
    HIGH_AUTHENTICITY: {
        id: 'high_authenticity',
        name: 'Authentic Pro',
        description: 'Get 5 certificates with 95%+ authenticity score',
        icon: '⭐',
        points: 60,
        color: '#FFD700'
    },
    FAST_LEARNER: {
        id: 'fast_learner',
        name: 'Fast Learner',
        description: 'Upload 3 certificates in 7 days',
        icon: '⚡',
        points: 45,
        color: '#F59E0B'
    },
    MONTH_STREAK: {
        id: 'month_streak',
        name: '30-Day Champion',
        description: 'Log in for 30 consecutive days',
        icon: '🔥',
        points: 100,
        color: '#EF4444'
    },
    DIVERSE_LEARNER: {
        id: 'diverse_learner',
        name: 'Jack of All Trades',
        description: 'Get certificates from 5 different domains',
        icon: '🎭',
        points: 70,
        color: '#8B5CF6'
    },
    EARLY_ADOPTER: {
        id: 'early_adopter',
        name: 'Early Bird',
        description: 'Among first 100 users on platform',
        icon: '🐦',
        points: 25,
        color: '#06B6D4'
    },
    HELPING_HAND: {
        id: 'helping_hand',
        name: 'Community Helper',
        description: 'Help verify 3 peer certificates',
        icon: '🤝',
        points: 35,
        color: '#14B8A6'
    },
    PORTFOLIO_SHOWCASE: {
        id: 'portfolio_showcase',
        name: 'Portfolio Master',
        description: 'Create public portfolio with 10+ certificates',
        icon: '🎨',
        points: 55,
        color: '#EC4899'
    }
};

// Badge categories
export const BADGE_CATEGORIES = {
    ORGANIZATION: {
        GOVERNMENT: { name: 'Govt Verified', icon: '🏛️', color: '#10B981' },
        TECH_GIANT: { name: 'Tech Certified', icon: '💻', color: '#3B82F6' },
        EDUCATION: { name: 'Academically Verified', icon: '🎓', color: '#8B5CF6' },
        COMPETITION: { name: 'Competition Winner', icon: '🏆', color: '#F59E0B' }
    },
    SKILL_LEVEL: {
        BEGINNER: { name: 'Beginner', icon: '🌱', color: '#10B981' },
        INTERMEDIATE: { name: 'Intermediate', icon: '🌿', color: '#3B82F6' },
        ADVANCED: { name: 'Advanced', icon: '🌳', color: '#8B5CF6' },
        EXPERT: { name: 'Expert', icon: '🎯', color: '#EF4444' }
    },
    DOMAIN: {
        AI: { name: 'AI Specialist', icon: '🤖', color: '#3B82F6' },
        WEB_DEV: { name: 'Web Developer', icon: '🌐', color: '#10B981' },
        DATA: { name: 'Data Analyst', icon: '📊', color: '#F59E0B' },
        SECURITY: { name: 'Security Expert', icon: '🔒', color: '#EF4444' }
    }
};

// Level thresholds
export const LEVEL_SYSTEM = [
    { level: 1, name: 'Beginner', minPoints: 0, maxPoints: 49, color: '#9CA3AF' },
    { level: 2, name: 'Novice', minPoints: 50, maxPoints: 99, color: '#10B981' },
    { level: 3, name: 'Learner', minPoints: 100, maxPoints: 199, color: '#3B82F6' },
    { level: 4, name: 'Skilled', minPoints: 200, maxPoints: 349, color: '#8B5CF6' },
    { level: 5, name: 'Professional', minPoints: 350, maxPoints: 549, color: '#F59E0B' },
    { level: 6, name: 'Expert', minPoints: 550, maxPoints: 799, color: '#EF4444' },
    { level: 7, name: 'Master', minPoints: 800, maxPoints: Infinity, color: '#FFD700' }
];

/**
 * GamificationTracker class to manage user progress
 */
export class GamificationTracker {
    constructor(userId) {
        this.userId = userId;
        this.storageKey = `gamification_${userId}`;
        this.data = this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Failed to parse gamification data', e);
            }
        }
        
        // Default structure
        return {
            points: 0,
            level: 1,
            achievements: [],
            badges: [],
            streak: 0,
            lastLoginDate: null,
            certificates: [],
            statistics: {
                certificatesUploaded: 0,
                certificatesVerified: 0,
                coursesCompleted: 0,
                jobsApplied: 0,
                profileViews: 0
            }
        };
    }

    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    }

    /**
     * Add points to user's total with motivational feedback
     */
    addPoints(points, reason = '') {
        this.data.points += points;
        const levelUpdate = this.updateLevel();
        this.saveData();
        
        // Generate motivational message
        const motivation = this.generatePointsMotivation(points, reason, levelUpdate);
        
        return {
            pointsAdded: points,
            totalPoints: this.data.points,
            newLevel: this.data.level,
            reason,
            motivation,
            celebration: levelUpdate.leveledUp ? this.getCelebration('levelup', levelUpdate.newLevel) : null
        };
    }

    /**
     * Update user level based on points
     */
    updateLevel() {
        const newLevel = LEVEL_SYSTEM.find(l => 
            this.data.points >= l.minPoints && this.data.points <= l.maxPoints
        );
        
        if (newLevel && newLevel.level !== this.data.level) {
            const oldLevel = this.data.level;
            this.data.level = newLevel.level;
            
            // Award level-up bonus
            this.addAchievement({
                id: `level_${newLevel.level}`,
                name: `Level ${newLevel.level} Unlocked`,
                description: `Reached ${newLevel.name} level`,
                icon: '⬆️',
                points: newLevel.level * 5,
                color: newLevel.color
            });
            
            return {
                leveledUp: true,
                oldLevel,
                newLevel: newLevel.level
            };
        }
        
        return { leveledUp: false };
    }

    /**
     * Add achievement (if not already earned) with celebration
     */
    addAchievement(achievement) {
        if (!this.data.achievements.find(a => a.id === achievement.id)) {
            this.data.achievements.push({
                ...achievement,
                earnedAt: new Date().toISOString()
            });
            
            if (achievement.points) {
                this.addPoints(achievement.points, `Achievement: ${achievement.name}`);
            }
            
            this.saveData();
            
            // Generate celebration
            const celebration = this.getCelebration('achievement', achievement);
            
            return { 
                earned: true, 
                achievement,
                celebration,
                motivation: this.generateAchievementMotivation(achievement)
            };
        }
        
        return { earned: false };
    }

    /**
     * Add badge
     */
    addBadge(badge) {
        if (!this.data.badges.find(b => b.name === badge.name)) {
            this.data.badges.push({
                ...badge,
                earnedAt: new Date().toISOString()
            });
            this.saveData();
            return { earned: true, badge };
        }
        return { earned: false };
    }

    /**
     * Process certificate upload and verification
     */
    processCertificate(verificationResult) {
        this.data.statistics.certificatesUploaded++;
        
        if (verificationResult.verificationLevel === 'verified') {
            this.data.statistics.certificatesVerified++;
        }

        // Store certificate data for tracking
        if (!this.data.certificates) {
            this.data.certificates = [];
        }
        
        this.data.certificates.push({
            id: verificationResult.extractedData?.certificateId || Date.now().toString(),
            uploadedAt: new Date().toISOString(),
            organizationName: verificationResult.extractedData?.organizationName,
            domain: verificationResult.extractedData?.domain,
            authenticityScore: verificationResult.authenticityScore,
            verificationLevel: verificationResult.verificationLevel
        });

        // Add gamification rewards from verification
        if (verificationResult.gamification) {
            this.addPoints(
                verificationResult.gamification.points,
                `Certificate: ${verificationResult.organizationTrust.name}`
            );
            
            verificationResult.gamification.badges.forEach(badge => {
                this.addBadge(badge);
            });
        }

        // Check for various achievements
        this.checkCertificateAchievements();
        this.checkAuthenticityAchievements(
            verificationResult.authenticityScore,
            verificationResult.crossVerification
        );
        this.checkTimeBasedAchievements();
        this.checkDiversityAchievements(this.data.certificates);
        
        this.saveData();
    }

    /**
     * Check and award certificate-related achievements
     */
    checkCertificateAchievements() {
        const { certificatesUploaded, certificatesVerified } = this.data.statistics;
        
        if (certificatesUploaded >= 1) {
            this.addAchievement(ACHIEVEMENTS.FIRST_CERTIFICATE);
        }
        
        if (certificatesVerified >= 1) {
            this.addAchievement(ACHIEVEMENTS.VERIFIED_CERTIFICATE);
        }
        
        if (certificatesVerified >= 5) {
            this.addAchievement(ACHIEVEMENTS.FIVE_CERTIFICATES);
        }
        
        if (certificatesVerified >= 10) {
            this.addAchievement(ACHIEVEMENTS.TEN_CERTIFICATES);
        }
    }

    /**
     * Update login streak
     */
    updateStreak() {
        const today = new Date().toDateString();
        const lastLogin = this.data.lastLoginDate ? new Date(this.data.lastLoginDate).toDateString() : null;
        
        if (lastLogin === today) {
            // Already logged in today
            return { streakContinued: false, streak: this.data.streak };
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (lastLogin === yesterdayStr) {
            // Consecutive day
            this.data.streak++;
        } else if (lastLogin !== today) {
            // Streak broken
            this.data.streak = 1;
        }
        
        this.data.lastLoginDate = new Date().toISOString();
        
        // Check streak achievements
        if (this.data.streak >= 7) {
            this.addAchievement(ACHIEVEMENTS.WEEK_STREAK);
        }
        
        // Check for 30-day streak
        this.updateStreakAchievements();
        
        this.saveData();
        return { streakContinued: true, streak: this.data.streak };
    }

    /**
     * Get current level information
     */
    getCurrentLevel() {
        return LEVEL_SYSTEM.find(l => l.level === this.data.level) || LEVEL_SYSTEM[0];
    }

    /**
     * Get progress to next level
     */
    getProgressToNextLevel() {
        const currentLevel = this.getCurrentLevel();
        const nextLevel = LEVEL_SYSTEM.find(l => l.level === this.data.level + 1);
        
        if (!nextLevel) {
            return { percentage: 100, pointsNeeded: 0 };
        }
        
        const pointsInCurrentLevel = this.data.points - currentLevel.minPoints;
        const pointsForNextLevel = nextLevel.minPoints - currentLevel.minPoints;
        const percentage = Math.round((pointsInCurrentLevel / pointsForNextLevel) * 100);
        const pointsNeeded = nextLevel.minPoints - this.data.points;
        
        return {
            percentage: Math.min(percentage, 100),
            pointsNeeded: Math.max(pointsNeeded, 0),
            nextLevel
        };
    }

    /**
     * Get user's complete profile
     */
    getProfile() {
        return {
            points: this.data.points,
            level: this.data.level,
            levelInfo: this.getCurrentLevel(),
            progress: this.getProgressToNextLevel(),
            achievements: this.data.achievements,
            badges: this.data.badges,
            streak: this.data.streak,
            statistics: this.data.statistics
        };
    }

    /**
     * Get recent activity
     */
    getRecentActivity(limit = 5) {
        const activities = [
            ...this.data.achievements.map(a => ({
                type: 'achievement',
                ...a
            })),
            ...this.data.badges.map(b => ({
                type: 'badge',
                ...b
            }))
        ].sort((a, b) => new Date(b.earnedAt) - new Date(a.earnedAt));
        
        return activities.slice(0, limit);
    }

    /**
     * Check for authenticity-based achievements
     */
    checkAuthenticityAchievements(authenticityScore, crossVerification) {
        // Perfect Match Achievement
        if (crossVerification && crossVerification.overallMatch === 100) {
            this.addAchievement(ACHIEVEMENTS.PERFECT_MATCH);
        }
        
        // Track high authenticity certificates
        if (!this.data.highAuthCerts) {
            this.data.highAuthCerts = 0;
        }
        
        if (authenticityScore >= 95) {
            this.data.highAuthCerts++;
            
            if (this.data.highAuthCerts >= 5) {
                this.addAchievement(ACHIEVEMENTS.HIGH_AUTHENTICITY);
            }
        }
        
        this.saveData();
    }

    /**
     * Check for time-based achievements (fast learner)
     */
    checkTimeBasedAchievements() {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentCerts = (this.data.certificates || []).filter(cert => {
            const certDate = new Date(cert.uploadedAt);
            return certDate >= sevenDaysAgo;
        });
        
        if (recentCerts.length >= 3) {
            this.addAchievement(ACHIEVEMENTS.FAST_LEARNER);
        }
    }

    /**
     * Check for diversity achievements
     */
    checkDiversityAchievements(allCertificates) {
        const domains = new Set();
        
        (allCertificates || []).forEach(cert => {
            if (cert.domain) {
                domains.add(cert.domain);
            }
        });
        
        if (domains.size >= 5) {
            this.addAchievement(ACHIEVEMENTS.DIVERSE_LEARNER);
        }
    }

    /**
     * Update streak achievement checks (30-day streak)
     */
    updateStreakAchievements() {
        if (this.data.streak >= 30) {
            this.addAchievement(ACHIEVEMENTS.MONTH_STREAK);
        }
    }

    /**
     * Get leaderboard position (requires all users' data)
     */
    getLeaderboardPosition(allUsersData) {
        const sorted = allUsersData.sort((a, b) => b.points - a.points);
        const position = sorted.findIndex(u => u.userId === this.userId) + 1;
        
        return {
            position,
            total: allUsersData.length,
            percentile: Math.round((1 - (position / allUsersData.length)) * 100),
            topPerformer: position <= 10,
            above: position > 1 ? sorted[position - 2] : null,
            below: position < allUsersData.length ? sorted[position] : null
        };
    }

    /**
     * Get milestone celebrations
     */
    getMilestones() {
        const milestones = [];
        
        // Points milestones
        const pointMilestones = [50, 100, 250, 500, 1000, 2500, 5000];
        pointMilestones.forEach(milestone => {
            if (this.data.points >= milestone) {
                milestones.push({
                    type: 'points',
                    value: milestone,
                    achieved: true,
                    icon: '🎯',
                    message: `${milestone} Total Points!`
                });
            }
        });
        
        // Certificate milestones
        const certMilestones = [1, 5, 10, 25, 50, 100];
        certMilestones.forEach(milestone => {
            if (this.data.statistics.certificatesVerified >= milestone) {
                milestones.push({
                    type: 'certificates',
                    value: milestone,
                    achieved: true,
                    icon: '📜',
                    message: `${milestone} Verified Certificates!`
                });
            }
        });
        
        // Streak milestones
        const streakMilestones = [7, 14, 30, 60, 90, 180, 365];
        streakMilestones.forEach(milestone => {
            if (this.data.streak >= milestone) {
                milestones.push({
                    type: 'streak',
                    value: milestone,
                    achieved: true,
                    icon: '🔥',
                    message: `${milestone}-Day Streak!`
                });
            }
        });
        
        return milestones;
    }

    /**
     * Get shareable achievement card data
     */
    getShareableCard(achievementId) {
        const achievement = this.data.achievements.find(a => a.id === achievementId);
        
        if (!achievement) return null;
        
        return {
            title: achievement.name,
            description: achievement.description,
            icon: achievement.icon,
            earnedAt: achievement.earnedAt,
            userLevel: this.data.level,
            userName: this.userId,
            shareUrl: `${window.location.origin}/achievement/${achievementId}`,
            imageData: this.generateAchievementImage(achievement)
        };
    }

    /**
     * Generate achievement image for social sharing
     */
    generateAchievementImage(achievement) {
        // This would typically generate a canvas image
        // For now, return SVG data
        return {
            svg: `
                <svg width="600" height="314" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:${achievement.color};stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#000;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <rect width="600" height="314" fill="url(#grad)"/>
                    <text x="300" y="100" font-size="60" text-anchor="middle" fill="white">${achievement.icon}</text>
                    <text x="300" y="180" font-size="32" text-anchor="middle" fill="white" font-weight="bold">${achievement.name}</text>
                    <text x="300" y="220" font-size="18" text-anchor="middle" fill="white">${achievement.description}</text>
                    <text x="300" y="270" font-size="16" text-anchor="middle" fill="rgba(255,255,255,0.7)">SkillBridge - Empowering Rural India</text>
                </svg>
            `,
            width: 600,
            height: 314
        };
    }

    /**
     * Get comparison with peer group
     */
    getPeerComparison(peerGroupData) {
        const avgPoints = peerGroupData.reduce((sum, p) => sum + p.points, 0) / peerGroupData.length;
        const avgLevel = peerGroupData.reduce((sum, p) => sum + p.level, 0) / peerGroupData.length;
        const avgCerts = peerGroupData.reduce((sum, p) => sum + (p.statistics?.certificatesVerified || 0), 0) / peerGroupData.length;
        
        return {
            points: {
                user: this.data.points,
                avg: Math.round(avgPoints),
                percentile: this.calculatePercentile(this.data.points, peerGroupData.map(p => p.points))
            },
            level: {
                user: this.data.level,
                avg: avgLevel.toFixed(1),
                ahead: this.data.level > avgLevel
            },
            certificates: {
                user: this.data.statistics.certificatesVerified,
                avg: Math.round(avgCerts),
                percentile: this.calculatePercentile(
                    this.data.statistics.certificatesVerified,
                    peerGroupData.map(p => p.statistics?.certificatesVerified || 0)
                )
            }
        };
    }

    /**
     * Calculate percentile ranking
     */
    calculatePercentile(value, allValues) {
        const sorted = allValues.sort((a, b) => a - b);
        const below = sorted.filter(v => v < value).length;
        return Math.round((below / sorted.length) * 100);
    }

    /**
     * Get personalized recommendations
     */
    getRecommendations() {
        const recommendations = [];
        
        // Check what to do next based on current state
        if (this.data.statistics.certificatesVerified < 5) {
            recommendations.push({
                type: 'certificate',
                title: 'Upload More Certificates',
                description: `Upload ${5 - this.data.statistics.certificatesVerified} more to unlock "Knowledge Seeker" achievement`,
                points: 50,
                icon: '📚'
            });
        }
        
        if (this.data.streak < 7) {
            recommendations.push({
                type: 'streak',
                title: 'Build Your Streak',
                description: `Log in for ${7 - this.data.streak} more days to earn "7-Day Streak"`,
                points: 40,
                icon: '🔥'
            });
        }
        
        if (this.data.statistics.jobsApplied === 0) {
            recommendations.push({
                type: 'job',
                title: 'Apply to Your First Job',
                description: 'Start your job hunt and earn 15 points',
                points: 15,
                icon: '💼'
            });
        }
        
        const progress = this.getProgressToNextLevel();
        if (progress.pointsNeeded < 50) {
            recommendations.push({
                type: 'level',
                title: 'Level Up Soon!',
                description: `Only ${progress.pointsNeeded} points to reach Level ${this.data.level + 1}`,
                points: progress.pointsNeeded,
                icon: '⬆️'
            });
        }
        
        return recommendations;
    }

    /**
     * Generate motivational message for points earned
     */
    generatePointsMotivation(points, reason, levelUpdate) {
        const messages = [];
        
        if (points >= 50) {
            messages.push(`🎉 Wow! ${points} points! You're crushing it!`);
        } else if (points >= 25) {
            messages.push(`⭐ Great job! +${points} points added to your profile!`);
        } else {
            messages.push(`👍 Nice! +${points} points earned!`);
        }
        
        if (levelUpdate && levelUpdate.leveledUp) {
            messages.push(`🚀 LEVEL UP! You've reached Level ${levelUpdate.newLevel}!`);
        }
        
        const progress = this.getProgressToNextLevel();
        if (progress.pointsNeeded <= 20) {
            messages.push(`🎯 So close! Only ${progress.pointsNeeded} points to next level!`);
        }
        
        return {
            primary: messages[0],
            secondary: messages.slice(1),
            encouragement: this.getRandomEncouragement()
        };
    }

    /**
     * Generate motivational message for achievement earned
     */
    generateAchievementMotivation(achievement) {
        const messages = [
            `🏆 Achievement Unlocked: ${achievement.name}!`,
            `${achievement.icon} ${achievement.description}`,
            `You've earned ${achievement.points} bonus points!`
        ];
        
        return {
            primary: messages[0],
            secondary: messages.slice(1),
            encouragement: this.getRandomEncouragement()
        };
    }

    /**
     * Get celebration animation/message
     */
    getCelebration(type, data) {
        const celebrations = {
            levelup: {
                title: `🎊 Level ${data} Achieved!`,
                message: `You're now a ${LEVEL_SYSTEM.find(l => l.level === data)?.name}!`,
                animation: 'confetti',
                color: LEVEL_SYSTEM.find(l => l.level === data)?.color,
                duration: 3000
            },
            achievement: {
                title: `${data.icon} ${data.name}!`,
                message: data.description,
                animation: 'badge-pop',
                color: data.color,
                duration: 2500
            },
            milestone: {
                title: `🎯 Milestone Reached!`,
                message: `${data} achievements unlocked!`,
                animation: 'sparkle',
                color: '#F59E0B',
                duration: 2000
            },
            streak: {
                title: `🔥 ${data} Day Streak!`,
                message: 'You\'re on fire! Keep it up!',
                animation: 'flame',
                color: '#EF4444',
                duration: 2000
            }
        };
        
        return celebrations[type] || null;
    }

    /**
     * Get random encouragement message
     */
    getRandomEncouragement() {
        const encouragements = [
            "Every step forward is progress!",
            "You're building an impressive skillset!",
            "Your dedication is inspiring!",
            "Keep pushing towards your goals!",
            "You're investing in your future!",
            "Skills today, success tomorrow!",
            "Your hard work will pay off!",
            "Rural India is proud of you!",
            "You're creating opportunities!",
            "Learning is your superpower!",
            "Your journey is just beginning!",
            "Every certificate brings you closer!",
            "You're unstoppable!",
            "Believe in your potential!",
            "You're making dreams reality!"
        ];
        
        return encouragements[Math.floor(Math.random() * encouragements.length)];
    }

    /**
     * Get daily motivation based on user's progress
     */
    getDailyMotivation() {
        const currentLevel = this.getCurrentLevel();
        const progress = this.getProgressToNextLevel();
        const streak = this.data.streak;
        
        let motivation = {
            greeting: this.getTimeBasedGreeting(),
            mainMessage: '',
            tasks: [],
            quote: this.getInspirationalQuote()
        };
        
        // Main message based on progress
        if (progress.percentage >= 80) {
            motivation.mainMessage = `🎯 You're ${progress.percentage}% to Level ${this.data.level + 1}! So close!`;
        } else if (streak >= 7) {
            motivation.mainMessage = `🔥 Amazing ${streak}-day streak! You're consistent!`;
        } else if (this.data.statistics.certificatesVerified === 0) {
            motivation.mainMessage = "🚀 Ready to start? Upload your first certificate!";
        } else {
            motivation.mainMessage = `💪 Level ${this.data.level} ${currentLevel.name}! Keep growing!`;
        }
        
        // Suggested tasks
        const recommendations = this.getRecommendations();
        motivation.tasks = recommendations.slice(0, 3);
        
        return motivation;
    }

    /**
     * Get time-based greeting
     */
    getTimeBasedGreeting() {
        const hour = new Date().getHours();
        
        if (hour < 12) return "🌅 Good Morning";
        if (hour < 17) return "☀️ Good Afternoon";
        if (hour < 21) return "🌆 Good Evening";
        return "🌙 Good Night";
    }

    /**
     * Get inspirational quote
     */
    getInspirationalQuote() {
        const quotes = [
            "Education is the most powerful weapon you can use to change the world. - Nelson Mandela",
            "The beautiful thing about learning is that no one can take it away from you. - B.B. King",
            "An investment in knowledge pays the best interest. - Benjamin Franklin",
            "The only way to do great work is to love what you do. - Steve Jobs",
            "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
            "Your skills are your greatest asset. Invest in them daily.",
            "Every expert was once a beginner. Keep learning!",
            "The future belongs to those who prepare for it today.",
            "Dream big, work hard, stay focused, and surround yourself with good people.",
            "Skill is the unified force of experience, intellect and passion in their operation."
        ];
        
        return quotes[Math.floor(Math.random() * quotes.length)];
    }

    /**
     * Export data for sharing
     */
    exportData() {
        return {
            userId: this.userId,
            profile: this.getProfile(),
            exportedAt: new Date().toISOString()
        };
    }

    /**
     * Reset data (for testing or user request)
     */
    reset() {
        localStorage.removeItem(this.storageKey);
        this.data = this.loadData();
    }
}

/**
 * Helper function to get tracker instance
 */
export function getGamificationTracker(userId) {
    return new GamificationTracker(userId);
}

/**
 * Calculate certificate contribution to profile strength
 */
export function calculateProfileStrength(userData) {
    let strength = 0;
    let maxStrength = 100;
    
    // Basic info (20%)
    if (userData.name) strength += 5;
    if (userData.email) strength += 5;
    if (userData.phone) strength += 5;
    if (userData.location) strength += 5;
    
    // Education (15%)
    if (userData.education) strength += 15;
    
    // Skills (20%)
    const skillsPercentage = Math.min((userData.skills?.length || 0) / 5, 1) * 20;
    strength += skillsPercentage;
    
    // Certificates (30%)
    const verifiedCerts = userData.certificates?.filter(c => c.status === 'verified').length || 0;
    const certsPercentage = Math.min(verifiedCerts / 3, 1) * 30;
    strength += certsPercentage;
    
    // Experience (15%)
    if (userData.experience) strength += 15;
    
    return Math.round(strength);
}

export default {
    GamificationTracker,
    getGamificationTracker,
    ACHIEVEMENTS,
    BADGE_CATEGORIES,
    LEVEL_SYSTEM,
    calculateProfileStrength
};
