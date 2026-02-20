/**
 * Example/Demo page showing certificate verification and gamification features
 * This can be used as a reference for integration
 */

import React, { useState, useEffect } from 'react';
import { Award, TrendingUp, Target, Zap } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import CertificateUpload from '../../components/certificates/CertificateUpload';
import VerifiedCertificateCard from '../../components/certificates/VerifiedCertificateCard';
import { getGamificationTracker, LEVEL_SYSTEM } from '../../utils/gamification';

const CertificationDemo = () => {
    const [certificates, setCertificates] = useState([]);
    const [gamificationProfile, setGamificationProfile] = useState(null);
    const userId = 'demo-user-123'; // In real app, get from auth context

    useEffect(() => {
        // Initialize gamification tracker
        const tracker = getGamificationTracker(userId);
        tracker.updateStreak(); // Update login streak
        setGamificationProfile(tracker.getProfile());
    }, []);

    const handleCertificatesChange = (updatedCertificates) => {
        setCertificates(updatedCertificates);

        // Update gamification for verified certificates
        const tracker = getGamificationTracker(userId);
        
        updatedCertificates.forEach(cert => {
            if (cert.status === 'verified' && cert.verificationResult) {
                tracker.processCertificate(cert.verificationResult);
            }
        });

        // Refresh gamification profile
        setGamificationProfile(tracker.getProfile());
    };

    const verifiedCertificates = certificates.filter(c => c.status === 'verified');

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Certificate Verification & Gamification</h1>
                <p className="text-secondary">
                    Upload your certificates, get them verified, and earn rewards!
                </p>
            </div>

            {/* Gamification Dashboard */}
            {gamificationProfile && (
                <div className="mb-8">
                    <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Award className="text-accent" />
                                Your Progress
                            </h2>
                            <Badge variant="primary">
                                Level {gamificationProfile.level} - {gamificationProfile.levelInfo.name}
                            </Badge>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="stat-card">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-amber-100 rounded-lg">
                                        <Zap className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold">{gamificationProfile.points}</div>
                                        <div className="text-sm text-secondary">Total Points</div>
                                    </div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <TrendingUp className="text-success" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold">{gamificationProfile.statistics.certificatesVerified}</div>
                                        <div className="text-sm text-secondary">Verified Certs</div>
                                    </div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <Award className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold">{gamificationProfile.badges.length}</div>
                                        <div className="text-sm text-secondary">Badges Earned</div>
                                    </div>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-red-100 rounded-lg">
                                        <Target className="text-error" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold">{gamificationProfile.streak}</div>
                                        <div className="text-sm text-secondary">Day Streak 🔥</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Level Progress Bar */}
                        <div className="level-progress">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium">
                                    Progress to Level {gamificationProfile.level + 1}
                                </span>
                                <span className="text-sm text-secondary">
                                    {gamificationProfile.progress.pointsNeeded} points needed
                                </span>
                            </div>
                            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                                    style={{ width: `${gamificationProfile.progress.percentage}%` }}
                                />
                            </div>
                        </div>

                        {/* Recent Badges */}
                        {gamificationProfile.badges.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-sm font-bold mb-3">Recent Badges</h3>
                                <div className="flex flex-wrap gap-2">
                                    {gamificationProfile.badges.slice(-5).map((badge, idx) => (
                                        <div 
                                            key={idx}
                                            className="flex items-center gap-2 px-3 py-2 bg-white rounded-full border-2"
                                            style={{ borderColor: badge.color }}
                                        >
                                            <span className="text-lg">{badge.icon}</span>
                                            <span className="text-sm font-semibold">{badge.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Recent Achievements */}
                        {gamificationProfile.achievements.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-sm font-bold mb-3">Recent Achievements</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {gamificationProfile.achievements.slice(-4).map((achievement, idx) => (
                                        <div 
                                            key={idx}
                                            className="flex items-center gap-3 p-3 bg-white rounded-lg border"
                                            style={{ borderColor: achievement.color }}
                                        >
                                            <span className="text-2xl">{achievement.icon}</span>
                                            <div className="flex-1">
                                                <div className="font-semibold text-sm">{achievement.name}</div>
                                                <div className="text-xs text-secondary">{achievement.description}</div>
                                            </div>
                                            <Badge variant="primary">+{achievement.points}</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            )}

            {/* Certificate Upload Section */}
            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Upload & Verify Certificates</h2>
                <CertificateUpload 
                    onCertificatesChange={handleCertificatesChange}
                    existingCertificates={certificates}
                />
            </div>

            {/* Verified Certificates Display */}
            {verifiedCertificates.length > 0 && (
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Your Verified Certificates</h2>
                        <Badge variant="success">
                            {verifiedCertificates.length} Verified
                        </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6">
                        {verifiedCertificates.map(cert => (
                            <VerifiedCertificateCard 
                                key={cert.id}
                                certificate={cert}
                                compact={false}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Instructions Card */}
            <Card className="p-6 bg-blue-50 border-l-4 border-blue-500">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                    <Award className="text-primary" />
                    How It Works
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                    <li>Upload your certificate (JPG, PNG, or PDF)</li>
                    <li>Provide certificate details (organization, ID, course name)</li>
                    <li>Click "Verify Certificate" to start verification</li>
                    <li>System checks authenticity and assigns scores</li>
                    <li>Earn points, badges, and achievements</li>
                    <li>Level up your profile!</li>
                </ol>
                <div className="mt-4 p-3 bg-white rounded-lg">
                    <strong>💡 Tips:</strong>
                    <ul className="text-sm text-secondary mt-2 space-y-1">
                        <li>• Certificates from trusted organizations get higher scores</li>
                        <li>• Include certificate ID for API verification</li>
                        <li>• Clear, high-quality images score better</li>
                        <li>• Recent certificates (within 2 years) earn bonus points</li>
                    </ul>
                </div>
            </Card>

            <style jsx>{`
                .stat-card {
                    padding: 1rem;
                    background: white;
                    border-radius: 0.5rem;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                .level-progress {
                    margin-top: 1rem;
                }
                .grid {
                    display: grid;
                }
                .grid-cols-1 {
                    grid-template-columns: repeat(1, minmax(0, 1fr));
                }
                @media (min-width: 768px) {
                    .md\\:grid-cols-2 {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                    .md\\:grid-cols-4 {
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                    }
                }
                .gap-2 { gap: 0.5rem; }
                .gap-3 { gap: 0.75rem; }
                .gap-4 { gap: 1rem; }
                .gap-6 { gap: 1.5rem; }
                .mb-2 { margin-bottom: 0.5rem; }
                .mb-3 { margin-bottom: 0.75rem; }
                .mb-4 { margin-bottom: 1rem; }
                .mb-6 { margin-bottom: 1.5rem; }
                .mb-8 { margin-bottom: 2rem; }
                .mt-2 { margin-top: 0.5rem; }
                .mt-4 { margin-top: 1rem; }
                .mt-6 { margin-top: 1.5rem; }
                .p-3 { padding: 0.75rem; }
                .p-6 { padding: 1.5rem; }
                .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
                .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
                .flex { display: flex; }
                .items-center { align-items: center; }
                .justify-between { justify-content: space-between; }
                .text-sm { font-size: 0.875rem; }
                .text-xs { font-size: 0.75rem; }
                .text-xl { font-size: 1.25rem; }
                .text-2xl { font-size: 1.5rem; }
                .text-3xl { font-size: 1.875rem; }
                .text-lg { font-size: 1.125rem; }
                .font-bold { font-weight: 700; }
                .font-semibold { font-weight: 600; }
                .font-medium { font-weight: 500; }
                .text-secondary { color: #6b7280; }
                .text-primary { color: #1e3a8a; }
                .text-success { color: #10b981; }
                .text-error { color: #ef4444; }
                .text-accent { color: #f59e0b; }
                .rounded-lg { border-radius: 0.5rem; }
                .rounded-full { border-radius: 9999px; }
                .border { border-width: 1px; }
                .border-2 { border-width: 2px; }
                .border-l-4 { border-left-width: 4px; }
                .flex-1 { flex: 1; }
                .flex-wrap { flex-wrap: wrap; }
                .list-decimal { list-style-type: decimal; }
                .list-inside { list-style-position: inside; }
                .space-y-1 > * + * { margin-top: 0.25rem; }
                .space-y-2 > * + * { margin-top: 0.5rem; }
                .bg-gradient-to-br {
                    background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
                }
                .from-indigo-50 { --tw-gradient-from: #eef2ff; }
                .to-purple-50 { --tw-gradient-to: #faf5ff; }
                .bg-blue-50 { background-color: #eff6ff; }
                .border-blue-500 { border-color: #3b82f6; }
            `}</style>
        </div>
    );
};

export default CertificationDemo;
