import React, { useState, useEffect } from 'react';
import './NumbersOnlyPassword.css'; // We'll create this next

const NumbersOnlyPassword = () => {
    // State for password value (numbers-only string)
    const [password, setPassword] = useState('');
    // State to track if password is visible
    const [showPassword, setShowPassword] = useState(false);
    // Validation error message
    const [error, setError] = useState('');
    // Password strength
    const [strength, setStrength] = useState(0);

    // Helper: compute password strength based on length
    const computeStrength = (pwd) => {
        const len = pwd.length;
        if (len === 0) return 0;
        if (len <= 3) return 25;
        if (len <= 6) return 55;
        if (len <= 9) return 80;
        return 100;
    };

    // Handle password changes: only allow digits (0-9)
    const handlePasswordChange = (e) => {
        const rawValue = e.target.value;
        // Regex to filter out any non-digit character
        const digitsOnly = rawValue.replace(/[^0-9]/g, '');
        
        // Update password with cleaned digits
        setPassword(digitsOnly);
        
        // Provide error feedback if user attempted to enter non-digit characters
        if (rawValue !== digitsOnly && rawValue.length > 0) {
            setError('✖ Only numeric digits (0-9) are allowed. Invalid characters were removed.');
        } else {
            setError('');
        }
        
        // Recalculate strength
        setStrength(computeStrength(digitsOnly));
    };
    
    // Update strength whenever password changes
    useEffect(() => {
        setStrength(computeStrength(password));
    }, [password]);
    
    // Clear entire field
    const handleReset = () => {
        setPassword('');
        setError('');
        setStrength(0);
    };
    
    // Copy password to clipboard
    const handleCopy = async () => {
        if (password.length === 0) {
            setError('⚠️ Nothing to copy — password is empty.');
            setTimeout(() => {
                if (password.length === 0) setError('');
            }, 1800);
            return;
        }
        
        try {
            await navigator.clipboard.writeText(password);
            // Show temporary success feedback
            const originalError = error;
            setError('✓ Copied to clipboard!');
            setTimeout(() => {
                if (error === '✓ Copied to clipboard!') {
                    setError(originalError && originalError !== '✓ Copied to clipboard!' ? originalError : '');
                }
            }, 1500);
        } catch (err) {
            setError('Failed to copy to clipboard');
        }
    };
    
    // Toggle visibility
    const toggleVisibility = () => {
        setShowPassword(prev => !prev);
    };
    
    // Determine strength bar color
    let strengthColor = '#e2e8f0';
    if (strength <= 25 && password.length > 0) strengthColor = '#ef4444';
    if (strength > 25 && strength <= 55) strengthColor = '#f97316';
    if (strength > 55 && strength <= 80) strengthColor = '#eab308';
    if (strength > 80) strengthColor = '#22c55e';
    
    // Validation message
    let validationMessage = null;
    if (password.length === 0) {
        validationMessage = { type: 'info', text: '📌 Enter a numeric password (digits only)' };
    } else {
        validationMessage = { type: 'success', text: `✅ Valid numbers-only password (${password.length} digit${password.length !== 1 ? 's' : ''})` };
    }
    
    return (
        <div className="password-card">
            <h2>
                <span>🔐</span> Numbers Only
            </h2>
            <div className="sub">Secure PIN-style password · digits only</div>
            
            <div className="input-group">
                <label>
                    <span className="label-text">
                        <span>🔢 Password / PIN</span>
                        <span className="digit-badge">0–9 only</span>
                    </span>
                    <span className="digit-count">{password.length} digits</span>
                </label>
                <div className="password-wrapper">
                    <input
                        type={showPassword ? "text" : "password"}
                        className="password-input"
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="e.g., 4892 or 123456"
                        inputMode="numeric"
                        autoComplete="off"
                        autoFocus
                    />
                    <button 
                        type="button"
                        className="toggle-visibility"
                        onClick={toggleVisibility}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? '👁️‍🗨️' : '👁️'}
                    </button>
                </div>
            </div>
            
            {/* Validation area */}
            <div className={`validation-area ${error ? 'error' : 'success'}`}>
                {error ? (
                    <div className="error-message">
                        <span>⚠️</span> {error}
                    </div>
                ) : (
                    <div className="success-message">
                        <span>{validationMessage.type === 'success' ? '✓' : 'ℹ️'}</span> 
                        {validationMessage.text}
                    </div>
                )}
                
                {/* Strength meter */}
                {password.length > 0 && (
                    <div className="strength-meter">
                        <div 
                            className="strength-fill" 
                            style={{ width: `${strength}%`, backgroundColor: strengthColor }}
                        ></div>
                    </div>
                )}
                
                <div className="stats">
                    <span>🔒 strength: {strength === 0 ? 'none' : strength <= 25 ? 'weak' : strength <= 55 ? 'medium' : strength <= 80 ? 'good' : 'strong'}</span>
                    <span>📏 min 1 digit · max unlimited</span>
                </div>
                
                <div className="hint">
                    <span>💡 Tip: Use only digits 0-9</span>
                    <span>⌨️ Invalid chars auto-filtered</span>
                </div>
            </div>
            
            {/* Action buttons */}
            <button onClick={handleCopy} className="action-btn">
                📋 Copy password
            </button>
            <button onClick={handleReset} className="action-btn reset-btn">
                🧹 Clear all digits
            </button>
            
            <footer>
                ⚡ Numbers-only policy • Any non-digit characters are instantly removed.<br/>
                {password ? `Current numeric value: ${password.length > 12 ? password.slice(0, 10) + '…' : password}` : '— no password set —'}
            </footer>
        </div>
    );
};

export default NumbersOnlyPassword;