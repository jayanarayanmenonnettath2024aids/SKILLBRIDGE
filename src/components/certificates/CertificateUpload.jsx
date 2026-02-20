import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader, X, Award, TrendingUp, Shield, Sparkles } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { verifyCertificate } from '../../utils/certificateVerification';
import './CertificateUpload.css';

const CertificateUpload = ({ onCertificatesChange, existingCertificates = [] }) => {
    const [certificates, setCertificates] = useState(existingCertificates);
    const [uploading, setUploading] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [currentFile, setCurrentFile] = useState(null);
    const [showManualEntry, setShowManualEntry] = useState(false);
    const [manualData, setManualData] = useState({
        organization: '',
        certificateId: '',
        courseName: '',
        issueDate: ''
    });
    const fileInputRef = useRef(null);

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        for (const file of files) {
            // Validate file type
            if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
                alert('Please upload only image or PDF files');
                continue;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                continue;
            }

            await processFile(file);
        }

        // Reset input
        e.target.value = '';
    };

    const processFile = async (file) => {
        setUploading(true);
        setCurrentFile(file.name);
        setShowManualEntry(true);

        // Create preview URL
        const previewUrl = URL.createObjectURL(file);

        // Add to certificates with pending status
        const newCert = {
            id: Date.now() + Math.random(),
            file,
            fileName: file.name,
            fileSize: file.size,
            previewUrl,
            status: 'pending',
            uploadedAt: new Date().toISOString()
        };

        setCertificates(prev => [...prev, newCert]);
        setUploading(false);
    };

    const handleVerifyCertificate = async (certId) => {
        const cert = certificates.find(c => c.id === certId);
        if (!cert) return;

        setVerifying(true);

        try {
            // Verify certificate with provided manual data
            const verificationResult = await verifyCertificate(cert.file, manualData);

            // Update certificate with verification results
            setCertificates(prev => prev.map(c => 
                c.id === certId 
                    ? {
                        ...c,
                        status: 'verified',
                        verificationResult,
                        verifiedAt: new Date().toISOString()
                    }
                    : c
            ));

            // Notify parent component
            const updatedCerts = certificates.map(c => 
                c.id === certId 
                    ? { ...c, status: 'verified', verificationResult }
                    : c
            );
            onCertificatesChange && onCertificatesChange(updatedCerts);

            // Reset manual entry
            setShowManualEntry(false);
            setManualData({
                organization: '',
                certificateId: '',
                courseName: '',
                issueDate: ''
            });

        } catch (error) {
            console.error('Verification error:', error);
            setCertificates(prev => prev.map(c => 
                c.id === certId 
                    ? { ...c, status: 'error', error: error.message }
                    : c
            ));
        } finally {
            setVerifying(false);
        }
    };

    const handleRemoveCertificate = (certId) => {
        const cert = certificates.find(c => c.id === certId);
        if (cert?.previewUrl) {
            URL.revokeObjectURL(cert.previewUrl);
        }
        
        const updated = certificates.filter(c => c.id !== certId);
        setCertificates(updated);
        onCertificatesChange && onCertificatesChange(updated);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'verified':
                return <CheckCircle className="text-success" size={20} />;
            case 'pending':
                return <AlertCircle className="text-warning" size={20} />;
            case 'error':
                return <AlertCircle className="text-error" size={20} />;
            default:
                return <FileText size={20} />;
        }
    };

    const getVerificationBadge = (result) => {
        if (!result) return null;

        const level = result.verificationLevel;
        const variants = {
            'verified': 'success',
            'likely-genuine': 'warning',
            'unverified': 'neutral'
        };

        return (
            <Badge variant={variants[level] || 'neutral'}>
                {level === 'verified' ? '✓ Verified' : 
                 level === 'likely-genuine' ? '~ Likely Genuine' : '? Unverified'}
            </Badge>
        );
    };

    const getTotalPoints = () => {
        return certificates
            .filter(c => c.verificationResult)
            .reduce((sum, c) => sum + (c.verificationResult.gamification?.points || 0), 0);
    };

    const getTotalBadges = () => {
        const badges = [];
        certificates.forEach(c => {
            if (c.verificationResult?.gamification?.badges) {
                badges.push(...c.verificationResult.gamification.badges);
            }
        });
        return badges;
    };

    return (
        <div className="certificate-upload-container">
            {/* Upload Area */}
            <Card className="upload-dropzone" onClick={() => fileInputRef.current?.click()}>
                <Upload size={48} className="text-primary mb-3" />
                <h3 className="font-bold mb-2">Upload Certificates</h3>
                <p className="text-sm text-secondary mb-4">
                    Drag & drop or click to upload. Supports JPG, PNG, PDF (max 5MB)
                </p>
                <Button variant="primary" size="sm" disabled={uploading}>
                    {uploading ? <Loader className="animate-spin" size={18} /> : 'Choose Files'}
                </Button>
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,application/pdf"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                />
            </Card>

            {/* Manual Entry Form (shown after file upload) */}
            {showManualEntry && certificates.some(c => c.status === 'pending') && (
                <Card className="manual-entry-card mt-4">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold flex items-center gap-2">
                            <FileText size={18} />
                            Certificate Details
                        </h4>
                        <button onClick={() => setShowManualEntry(false)} className="text-secondary">
                            <X size={18} />
                        </button>
                    </div>
                    <p className="text-sm text-secondary mb-4">
                        Help us verify your certificate by providing these details:
                    </p>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Organization/Issuer *</label>
                            <input
                                type="text"
                                placeholder="e.g., Google, NPTEL, Skill India"
                                value={manualData.organization}
                                onChange={(e) => setManualData({ ...manualData, organization: e.target.value })}
                                className="input-field"
                            />
                        </div>
                        <div className="form-group">
                            <label>Certificate ID (if available)</label>
                            <input
                                type="text"
                                placeholder="e.g., CERT-12345"
                                value={manualData.certificateId}
                                onChange={(e) => setManualData({ ...manualData, certificateId: e.target.value })}
                                className="input-field"
                            />
                        </div>
                        <div className="form-group">
                            <label>Course/Program Name</label>
                            <input
                                type="text"
                                placeholder="e.g., Web Development Fundamentals"
                                value={manualData.courseName}
                                onChange={(e) => setManualData({ ...manualData, courseName: e.target.value })}
                                className="input-field"
                            />
                        </div>
                        <div className="form-group">
                            <label>Issue Date</label>
                            <input
                                type="date"
                                value={manualData.issueDate}
                                onChange={(e) => setManualData({ ...manualData, issueDate: e.target.value })}
                                className="input-field"
                            />
                        </div>
                    </div>
                    <Button
                        onClick={() => {
                            const pendingCert = certificates.find(c => c.status === 'pending');
                            if (pendingCert) {
                                handleVerifyCertificate(pendingCert.id);
                            }
                        }}
                        disabled={!manualData.organization || verifying}
                        className="mt-4"
                    >
                        {verifying ? (
                            <>
                                <Loader className="animate-spin mr-2" size={18} />
                                Verifying...
                            </>
                        ) : (
                            <>
                                <Shield size={18} className="mr-2" />
                                Verify Certificate
                            </>
                        )}
                    </Button>
                </Card>
            )}

            {/* Gamification Stats */}
            {certificates.some(c => c.status === 'verified') && (
                <Card className="gamification-stats mt-4">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold flex items-center gap-2">
                            <Sparkles className="text-accent" size={18} />
                            Your Achievements
                        </h4>
                    </div>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <Award className="text-accent mb-2" size={32} />
                            <div className="stat-value">{getTotalPoints()}</div>
                            <div className="stat-label">Total Points</div>
                        </div>
                        <div className="stat-item">
                            <TrendingUp className="text-success mb-2" size={32} />
                            <div className="stat-value">{certificates.filter(c => c.status === 'verified').length}</div>
                            <div className="stat-label">Verified Certs</div>
                        </div>
                        <div className="stat-item">
                            <Shield className="text-primary mb-2" size={32} />
                            <div className="stat-value">{getTotalBadges().length}</div>
                            <div className="stat-label">Badges Earned</div>
                        </div>
                    </div>
                    {getTotalBadges().length > 0 && (
                        <div className="badges-row mt-4">
                            {getTotalBadges().map((badge, idx) => (
                                <div key={idx} className="earned-badge" style={{ borderColor: badge.color }}>
                                    <span className="badge-icon">{badge.icon}</span>
                                    <span className="badge-name">{badge.name}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            )}

            {/* Certificates List */}
            {certificates.length > 0 && (
                <div className="certificates-list mt-4">
                    <h4 className="font-bold mb-3">Uploaded Certificates ({certificates.length})</h4>
                    <div className="certificates-grid">
                        {certificates.map(cert => (
                            <CertificateCard
                                key={cert.id}
                                certificate={cert}
                                onRemove={handleRemoveCertificate}
                                getStatusIcon={getStatusIcon}
                                getVerificationBadge={getVerificationBadge}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

// Certificate Card Component
const CertificateCard = ({ certificate, onRemove, getStatusIcon, getVerificationBadge }) => {
    const [showDetails, setShowDetails] = useState(false);
    const result = certificate.verificationResult;

    return (
        <Card className="certificate-card">
            <div className="certificate-card-header">
                <div className="flex items-center gap-2">
                    {getStatusIcon(certificate.status)}
                    <span className="font-medium text-sm truncate">{certificate.fileName}</span>
                </div>
                <button
                    onClick={() => onRemove(certificate.id)}
                    className="text-secondary hover:text-error transition"
                >
                    <X size={16} />
                </button>
            </div>

            {certificate.status === 'verified' && result && (
                <>
                    <div className="certificate-scores">
                        <div className="score-item">
                            <div className="score-circle" style={{ 
                                background: `conic-gradient(#10B981 ${result.overallScore}%, #E5E7EB ${result.overallScore}%)` 
                            }}>
                                <span>{result.overallScore}</span>
                            </div>
                            <label>Overall</label>
                        </div>
                        <div className="score-item">
                            <div className="score-circle" style={{ 
                                background: `conic-gradient(#3B82F6 ${result.authenticityScore}%, #E5E7EB ${result.authenticityScore}%)` 
                            }}>
                                <span>{result.authenticityScore}</span>
                            </div>
                            <label>Authentic</label>
                        </div>
                        <div className="score-item">
                            <div className="score-circle" style={{ 
                                background: `conic-gradient(#F59E0B ${result.valueScore.score}%, #E5E7EB ${result.valueScore.score}%)` 
                            }}>
                                <span>{result.valueScore.score}</span>
                            </div>
                            <label>Value</label>
                        </div>
                    </div>

                    <div className="certificate-meta">
                        <div className="meta-row">
                            <span className="meta-label">Organization:</span>
                            <span className="meta-value">
                                {result.organizationTrust.name}
                                {result.organizationTrust.isTrusted && (
                                    <CheckCircle className="inline ml-1 text-success" size={14} />
                                )}
                            </span>
                        </div>
                        <div className="meta-row">
                            <span className="meta-label">Status:</span>
                            {getVerificationBadge(result)}
                        </div>
                        <div className="meta-row">
                            <span className="meta-label">Points Earned:</span>
                            <span className="meta-value text-accent font-bold">
                                +{result.gamification.points} pts
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="view-details-btn"
                    >
                        {showDetails ? 'Hide Details' : 'View Details'}
                    </button>

                    {showDetails && (
                        <div className="certificate-details">
                            <div className="detail-section">
                                <h5>Verification Method</h5>
                                <p>{result.verificationMethod}</p>
                            </div>
                            
                            {result.visualAuthenticity && (
                                <div className="detail-section">
                                    <h5>Authenticity Checks</h5>
                                    <div className="checks-list">
                                        {result.visualAuthenticity.checks.map((check, idx) => (
                                            <div key={idx} className="check-item">
                                                {check.passed ? 
                                                    <CheckCircle size={14} className="text-success" /> : 
                                                    <X size={14} className="text-error" />
                                                }
                                                <span>{check.name}</span>
                                                <span className="points">+{check.points}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {result.recommendations && result.recommendations.length > 0 && (
                                <div className="detail-section">
                                    <h5>Recommendations</h5>
                                    <ul className="recommendations-list">
                                        {result.recommendations.map((rec, idx) => (
                                            <li key={idx}>{rec}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            {certificate.status === 'pending' && (
                <div className="pending-state">
                    <AlertCircle className="text-warning" size={24} />
                    <p className="text-sm text-secondary mt-2">Awaiting verification details</p>
                </div>
            )}

            {certificate.status === 'error' && (
                <div className="error-state">
                    <AlertCircle className="text-error" size={24} />
                    <p className="text-sm text-error mt-2">{certificate.error}</p>
                </div>
            )}
        </Card>
    );
};

export default CertificateUpload;
