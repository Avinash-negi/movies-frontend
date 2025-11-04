'use client';

import { useState, useMemo, useRef } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Link,
} from '@mui/material';
import { isValidEmail } from '@/utils/validation';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/i18n/I18nProvider';
import { useRouter } from 'next/navigation';
import styles from './LoginForm.module.css';

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [backendError, setBackendError] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const validate = (emailToValidate: string, passwordToValidate: string) => {
    const next: { email?: string; password?: string } = {};
    if (!isValidEmail(emailToValidate)) next.email = t('validation.emailRequired');
    if (!passwordToValidate || passwordToValidate.length < 6) next.password = t('validation.passwordRequired');
    // Only set field errors, preserve backend error separately
    setErrors(next);
    setTouched({ email: true, password: true });
    return Object.keys(next).length === 0;
  };

  const isSubmitDisabled = useMemo(() => {
    if (!email || !password) return true;
    if (!isValidEmail(email)) return true;
    if (password.length < 6) return true;
    return false;
  }, [email, password]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Validate with current values
    const isValid = validate(email, password);
    
    if (!isValid) {
      return;
    }
    
    setLoading(true);
    setErrors({});
    setBackendError(undefined);
    
    try {
      await login(email, password, rememberMe);
      // Clear errors on successful login
      setBackendError(undefined);
      setErrors({});
    } catch (error: any) {
      // Extract error message from various possible formats
      let errorMessage = t('auth.loginFailed');
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 
                      error.response.data.error || 
                      errorMessage;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setBackendError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    // Only clear error if field becomes valid and was previously touched
    if (touched.email && errors.email && isValidEmail(value)) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    } else if (touched.email && !isValidEmail(value)) {
      // Show error immediately if field was touched and is invalid
      setErrors((prev) => ({ ...prev, email: t('validation.emailRequired') }));
    }
    // Preserve general error - don't clear it when typing
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    // Only clear error if field becomes valid and was previously touched
    if (touched.password && errors.password && value.length >= 6) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    } else if (touched.password && (!value || value.length < 6)) {
      // Show error immediately if field was touched and is invalid
      setErrors((prev) => ({ ...prev, password: t('validation.passwordRequired') }));
    }
    // Preserve general error - don't clear it when typing
  };

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    if (!isValidEmail(email)) {
      setErrors((prev) => ({ ...prev, email: t('validation.emailRequired') }));
    }
    // Preserve general error on blur
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    if (!password || password.length < 6) {
      setErrors((prev) => ({ ...prev, password: t('validation.passwordRequired') }));
    }
    // Preserve general error on blur
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      autoComplete="off"
      className={styles.form}
      onReset={(e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }}
      id="login-form"
    >
      <Typography
        component="h1"
        className={styles.title}
      >
        {t('auth.signIn')}
      </Typography>

      {backendError && (
        <Typography 
          key={`backend-error-${backendError}`}
          className={styles.errorMessage}
          sx={{
            color: '#FF6B6B',
            fontSize: '14px',
            textAlign: 'center',
            marginBottom: '8px',
            display: 'block',
            visibility: 'visible',
            opacity: 1,
            minHeight: '20px',
            fontWeight: 500,
            position: 'relative',
          }}
        >
          {backendError}
        </Typography>
      )}

      <TextField
        fullWidth
        name="email"
        placeholder={t('auth.email')}
        type="email"
        value={email}
        onChange={handleEmailChange}
        onBlur={handleEmailBlur}
        inputRef={emailInputRef}
        error={!!errors.email}
        helperText={errors.email || ' '}
        required
        autoComplete="off"
        data-form-type="other"
        className={styles.textField}
        sx={{
          '& .MuiFormHelperText-root': {
            margin: '4px 0 0 0',
            minHeight: '20px',
            fontSize: '12px',
            display: 'block',
            opacity: errors.email ? 1 : 0,
            color: errors.email ? '#FF6B6B' : 'transparent',
          },
          '& .MuiOutlinedInput-root': {
            border: errors.email ? '1px solid #FF6B6B' : '1px solid transparent',
          },
          '& .MuiOutlinedInput-root.Mui-error': {
            border: '1px solid #FF6B6B !important',
          },
          '& .MuiOutlinedInput-root fieldset': {
            border: 'none !important',
          },
        }}
      />

      <TextField
        fullWidth
        name="password"
        placeholder={t('auth.password')}
        type="password"
        value={password}
        onChange={handlePasswordChange}
        onBlur={handlePasswordBlur}
        inputRef={passwordInputRef}
        error={!!errors.password}
        helperText={errors.password || ' '}
        required
        autoComplete="new-password"
        data-form-type="other"
        className={styles.textField}
        sx={{
          '& .MuiFormHelperText-root': {
            margin: '4px 0 0 0',
            minHeight: '20px',
            fontSize: '12px',
            display: 'block',
            opacity: errors.password ? 1 : 0,
            color: errors.password ? '#FF6B6B' : 'transparent',
          },
          '& .MuiOutlinedInput-root': {
            border: errors.password ? '1px solid #FF6B6B' : '1px solid transparent',
          },
          '& .MuiOutlinedInput-root.Mui-error': {
            border: '1px solid #FF6B6B !important',
          },
          '& .MuiOutlinedInput-root fieldset': {
            border: 'none !important',
          },
        }}
      />

      <Box className={styles.checkboxContainer}>
        <FormControlLabel
          control={
            <Checkbox
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
            />
          }
          label={t('auth.rememberMe')}
          className={styles.checkboxLabel}
        />
      </Box>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={isSubmitDisabled || loading}
        className={styles.loginButton}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : t('common.login')}
      </Button>

      <Box className={styles.signupLinkContainer}>
        <Typography className={styles.signupLinkText}>
          {t('auth.dontHaveAccount')}{' '}
          <Link
            href="/signup"
            className={styles.signupLink}
            onClick={(e) => {
              e.preventDefault();
              router.push('/signup');
            }}
          >
            {t('auth.signUp')}
          </Link>
        </Typography>
      </Box>

      <Box className={styles.credentialsContainer}>
        <Typography className={styles.credentialsLabel}>
          Test Credentials:
        </Typography>
        <Typography className={styles.credentialsText}>
          Email: admin@gmail.com
        </Typography>
        <Typography className={styles.credentialsText}>
          Password: 123456
        </Typography>
      </Box>
    </Box>
  );
}
