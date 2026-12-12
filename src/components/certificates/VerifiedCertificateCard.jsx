import React, { useState } from 'react';
import { CheckCircle, Shield, TrendingUp, Award, ExternalLink, Download, Share2, AlertCircle, User } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import './VerifiedCertificateCard.css';

const VerifiedCertificateCard = ({ certificate, compact = false }) => {
    const [showDetails, setShowDetails] = useState(false);
    const result = certificate.verificationResult;

    if (!result) {
        return (
            <Card className="verified-cert-card-empty">
                <AlertCircle className="text-warning" size={24} />
                <p className="text-sm text-secondary">Certificate pending verification</p>
            </Card>
        );
    }

    const getVerificationColor = () => {
        switch (result.verificationLevel) {
            case 'verified': return '#10B981';
            case 'likely-genuine': return '#F59E0B';
            default: return '#9CA3AF';
        }
    };

    const getVerificationIcon = () => {
        switch (result.verificationLevel) {
            case 'verified': return <CheckCircle size={20} className="text-success" />;
            case 'likely-genuine': return <Shield size={20} className="text-warning" />;
            default: return <AlertCircle size={20} className="text-secondary" />;
        }
    };

    if (compact) {
        return (
            <Card className="verified-cert-card-compact">
                <div className="compact-header">
                    {getVerificationIcon()}
                    <div className="compact-info">
                        <h4>{result.extractedData.courseName || certificate.fileName}</h4>
                        <p className="text-sm text-secondary">{result.organizationTrust.name}</p>
                    </div>
                    <div className="compact-score" style={{ color: getVerificationColor() }}>
                        {result.overallScore}
                    </div>
                </div>
                {result.organizationTrust.isTrusted && (
                    <div className="trusted-badge">
                        <CheckCircle size={14} />
                        <span>Trusted Organization</span>
                    </div>
                )}
            </Card>
        );
    }

    return (
        <Card className="verified-cert-card">
            {/* Header */}
            <div className="cert-card-header">
                <div className="cert-title-section">
                    {getVerificationIcon()}
                    <div>
                        <h3 className="cert-title">{result.extractedData.courseName || 'Certificate'}</h3>
                        <p className="cert-organization">{result.organizationTrust.name}</p>
                    </div>
                </div>
                <div className="cert-actions">
                    <button className="icon-btn" title="Share">
                        <Share2 size={18} />
                    </button>
                    <button className="icon-btn" title="Download">
                        <Download size={18} />
                    </button>
                </div>
            </div>

            {/* Candidate Name Display */}
            {result.extractedData.candidateName && (
                <div className="cert-name-banner">
                    <div className="name-icon">
                        <User size={20} />
                    </div>
                    <div className="name-content">
                        <span className="name-label">Certificate Holder</span>
                        <h4 className="name-value">{result.extractedData.candidateName}</h4>
                        {result.crossVerification && result.crossVerification.nameMatch && (
                            <div className="name-verification">
                                {result.crossVerification.nameMatch.isMatch ? (
                                    <span className="verification-badge verified">
                                        <CheckCircle size={14} /> Name Verified ({result.crossVerification.nameMatch.matchPercentage}% match)
                                    </span>
                                ) : (
                                    <span className="verification-badge unverified">
                                        <AlertCircle size={14} /> Name mismatch detected
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Verification Status Banner */}
            <div className="verification-banner" style={{ background: `${getVerificationColor()}15`, borderLeft: `4px solid ${getVerificationColor()}` }}>
                <div className="banner-content">
                    <div className="banner-icon">{getVerificationIcon()}</div>
                    <div>
                        <strong>
                            {result.verificationLevel === 'verified' ? 'Verified Certificate' : 
                             result.verificationLevel === 'likely-genuine' ? 'Likely Genuine' : 'Unverified'}
                        </strong>
                        <p className="text-sm">
                            {result.verificationMethod === 'API' 
                                ? 'Verified through organization API' 
                                : 'Verified through visual inspection'}
                        </p>
                    </div>
                </div>
                {result.organizationTrust.isTrusted && (
                    <Badge variant="success">
                        <CheckCircle size={12} className="mr-1" />
                        Trusted Issuer
                    </Badge>
                )}
            </div>

            {/* Score Cards */}
            <div className="cert-scores-grid">
                <div className="score-card">
                    <div className="score-icon" style={{ background: '#10B98115' }}>
                        <Shield className="text-success" size={24} />
                    </div>
                    <div className="score-details">
                        <div className="score-number">{result.overallScore}</div>
                        <div className="score-label">Overall Score</div>
                    </div>
                </div>
                
                <div className="score-card">
                    <div className="score-icon" style={{ background: '#3B82F615' }}>
                        <CheckCircle className="text-primary" size={24} />
                    </div>
                    <div className="score-details">
                        <div className="score-number">{result.authenticityScore}</div>
                        <div className="score-label">Authenticity</div>
                    </div>
                </div>
                
                <div className="score-card">
                    <div className="score-icon" style={{ background: '#F59E0B15' }}>
                        <TrendingUp className="text-accent" size={24} />
                    </div>
                    <div className="score-details">
                        <div className="score-number">{result.valueScore.score}</div>
                        <div className="score-label">Value</div>
                    </div>
                </div>
            </div>

            {/* Motivational Message */}
            {result.motivation && (
                <div className="motivation-section">
                    <div className="motivation-main">
                        <span className="motivation-emoji">{result.motivation.emoji}</span>
                        <p className="motivation-message">{result.motivation.message}</p>
                    </div>
                    {result.motivation.tips && result.motivation.tips.length > 0 && (
                        <div className="motivation-tips">
                            {result.motivation.tips.map((tip, idx) => (
                                <div key={idx} className="motivation-tip">
                                    <span className="tip-bullet">•</span>
                                    <span className="tip-text">{tip}</span>
                                </div>
                            ))}
                        </div>
                    )}
                    {result.motivation.encouragement && (
                        <div className="motivation-encouragement">
                            💪 {result.motivation.encouragement}
                        </div>
                    )}
                </div>
            )}

            {/* Gamification Rewards */}
            {result.gamification && (
                <div className="cert-rewards">
                    <div className="rewards-header">
                        <Award className="text-accent" size={18} />
                        <span className="font-bold">Rewards Earned</span>
                    </div>
                    <div className="rewards-content">
                        <div className="reward-item">
                            <span className="reward-label">Points</span>
                            <span className="reward-value">+{result.gamification.points}</span>
                        </div>
                        {result.gamification.badges && result.gamification.badges.length > 0 && (
                            <div className="reward-badges">
                                {result.gamification.badges.map((badge, idx) => (
                                    <div key={idx} className="reward-badge" style={{ borderColor: badge.color }}>
                                        <span className="badge-emoji">{badge.icon}</span>
                                        <span className="badge-text">{badge.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Certificate Details */}
            {result.extractedData && (
                <div className="cert-metadata">
                    {result.extractedData.certificateId && (
                        <div className="meta-item">
                            <span className="meta-key">Certificate ID</span>
                            <span className="meta-value">{result.extractedData.certificateId}</span>
                        </div>
                    )}
                    {result.extractedData.issueDate && (
                        <div className="meta-item">
                            <span className="meta-key">Issue Date</span>
                            <span className="meta-value">{result.extractedData.issueDate}</span>
                        </div>
                    )}
                    {result.extractedData.candidateName && (
                        <div className="meta-item">
                            <span className="meta-key">Issued To</span>
                            <span className="meta-value">{result.extractedData.candidateName}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Toggle Details Button */}
            <button
                onClick={() => setShowDetails(!showDetails)}
                className="toggle-details-btn"
            >
                {showDetails ? 'Hide' : 'Show'} Verification Details
            </button>

            {/* Expanded Details */}
            {showDetails && (
                <div className="cert-details-expanded">
                    {/* Visual Authenticity Checks */}
                    {result.visualAuthenticity && (
                        <div className="detail-section">
                            <h4 className="detail-heading">Authenticity Checks</h4>
                            <div className="checks-grid">
                                {result.visualAuthenticity.checks.map((check, idx) => (
                                    <div key={idx} className={`check-row ${check.passed ? 'passed' : 'failed'}`}>
                                        <div className="check-left">
                                            {check.passed ? 
                                                <CheckCircle size={16} className="text-success" /> : 
                                                <AlertCircle size={16} className="text-error" />
                                            }
                                            <span>{check.name}</span>
                                        </div>
                                        <span className="check-points">+{check.points} pts</span>
                                    </div>
                                ))}
                            </div>
                            <div className="visual-score-summary">
                                <span>Visual Authenticity Level:</span>
                                <Badge variant={
                                    result.visualAuthenticity.level === 'high' ? 'success' : 
                                    result.visualAuthenticity.level === 'medium' ? 'warning' : 'neutral'
                                }>
                                    {result.visualAuthenticity.level.toUpperCase()}
                                </Badge>
                            </div>
                        </div>
                    )}

                    {/* Cross Verification Results */}
                    {result.crossVerification && (
                        <div className="detail-section">
                            <h4 className="detail-heading">Data Verification</h4>
                            <div className="cross-verify-summary">
                                <div className="verify-score">
                                    <span className="verify-label">Match Rate</span>
                                    <div className="verify-progress-ring">
                                        <svg width="80" height="80">
                                            <circle
                                                cx="40"
                                                cy="40"
                                                r="35"
                                                fill="none"
                                                stroke="#e5e7eb"
                                                strokeWidth="6"
                                            />
                                            <circle
                                                cx="40"
                                                cy="40"
                                                r="35"
                                                fill="none"
                                                stroke={result.crossVerification.overallMatch >= 80 ? '#10B981' : 
                                                       result.crossVerification.overallMatch >= 50 ? '#F59E0B' : '#EF4444'}
                                                strokeWidth="6"
                                                strokeDasharray={`${2 * Math.PI * 35 * result.crossVerification.overallMatch / 100} ${2 * Math.PI * 35}`}
                                                strokeLinecap="round"
                                                transform="rotate(-90 40 40)"
                                            />
                                            <text x="40" y="45" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1f2937">
                                                {result.crossVerification.overallMatch}%
                                            </text>
                                        </svg>
                                    </div>
                                </div>
                                
                                {result.crossVerification.mismatches && result.crossVerification.mismatches.length > 0 && (
                                    <div className="verify-mismatches">
                                        <h5 className="mismatch-title">
                                            <AlertCircle size={16} className="text-warning" />
                                            Data Verification Issues
                                        </h5>
                                        {result.crossVerification.mismatches.map((mismatch, idx) => (
                                            <div key={idx} className="mismatch-item">
                                                <div className="mismatch-field">{mismatch.field}</div>
                                                <div className="mismatch-comparison">
                                                    <div className="mismatch-row">
                                                        <span className="mismatch-label">You provided:</span>
                                                        <span className="mismatch-value">{mismatch.provided}</span>
                                                    </div>
                                                    <div className="mismatch-row">
                                                        <span className="mismatch-label">Certificate shows:</span>
                                                        <span className="mismatch-value">{mismatch.extracted}</span>
                                                    </div>
                                                    <div className="mismatch-similarity">
                                                        Similarity: {mismatch.similarity}%
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                
                                {result.crossVerification.overallMatch === 100 && (
                                    <div className="perfect-match-badge">
                                        <CheckCircle size={20} className="text-success" />
                                        <span>Perfect Match! All details verified ✨</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Value Factors */}
                    {result.valueScore && result.valueScore.factors && (
                        <div className="detail-section">
                            <h4 className="detail-heading">Value Assessment</h4>
                            <div className="factors-list">
                                {result.valueScore.factors.map((factor, idx) => (
                                    <div key={idx} className="factor-row">
                                        <span className="factor-name">{factor.name}</span>
                                        <div className="factor-bar">
                                            <div 
                                                className="factor-progress" 
                                                style={{ width: `${factor.points}%` }}
                                            />
                                        </div>
                                        <span className="factor-points">{factor.points}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Recommendations */}
                    {result.recommendations && result.recommendations.length > 0 && (
                        <div className="detail-section">
                            <h4 className="detail-heading">Recommendations</h4>
                            <ul className="recommendations">
                                {result.recommendations.map((rec, idx) => (
                                    <li key={idx}>{rec}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Verification Timestamp */}
                    <div className="verification-footer">
                        <small className="text-secondary">
                            Verified on {new Date(result.timestamp).toLocaleString()}
                        </small>
                    </div>
                </div>
            )}

            {/* External Verification Link (if available) */}
            {result.organizationTrust.isTrusted && result.extractedData.certificateId && (
                <div className="external-verify">
                    <ExternalLink size={14} />
                    <span>Verify directly with {result.organizationTrust.name}</span>
                </div>
            )}
        </Card>
    );
};

export default VerifiedCertificateCard;
