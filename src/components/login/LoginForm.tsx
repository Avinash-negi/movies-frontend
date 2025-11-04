'use client';

import { useState, useMemo } from 'react';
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
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!isValidEmail(email)) next.email = t('validation.emailRequired');
    if (!password || password.length < 6) next.password = t('validation.passwordRequired');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const isSubmitDisabled = useMemo(() => {
    if (!email || !password) return true;
    if (!isValidEmail(email)) return true;
    if (password.length < 6) return true;
    return false;
  }, [email, password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    setErrors({});
    
    try {
      await login(email, password, rememberMe);
    } catch (error: any) {
      setErrors({ general: error.message || t('auth.loginFailed') });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      className={styles.form}
    >
      <Typography
        component="h1"
        className={styles.title}
      >
        {t('auth.signIn')}
      </Typography>

      {errors.general && (
        <Typography className={styles.errorMessage}>
          {errors.general}
        </Typography>
      )}

      <TextField
        fullWidth
        placeholder={t('auth.email')}
        type="email"
        value={email}
        onChange={handleEmailChange}
        error={!!errors.email}
        helperText={errors.email}
        required
        autoComplete="email"
        className={styles.textField}
      />

      <TextField
        fullWidth
        placeholder={t('auth.password')}
        type="password"
        value={password}
        onChange={handlePasswordChange}
        error={!!errors.password}
        helperText={errors.password}
        required
        autoComplete="current-password"
        className={styles.textField}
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
