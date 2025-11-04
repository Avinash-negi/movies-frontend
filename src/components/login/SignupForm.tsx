'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Link,
} from '@mui/material';
import { isValidEmail } from '@/utils/validation';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/i18n/I18nProvider';
import { authService } from '@/services';
import styles from './SignupForm.module.css';

export default function SignupForm() {
  const router = useRouter();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; name?: string; general?: string }>({});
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
      await authService.register({ email, password, name: name || undefined });
      router.push('/login');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || t('auth.registerFailed');
      setErrors({ general: errorMessage });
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

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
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
        {t('auth.signUp')}
      </Typography>

      {errors.general && (
        <Typography className={styles.errorMessage}>
          {errors.general}
        </Typography>
      )}

      <TextField
        fullWidth
        placeholder={t('auth.name')}
        type="text"
        value={name}
        onChange={handleNameChange}
        error={!!errors.name}
        helperText={errors.name}
        autoComplete="name"
        className={styles.textField}
      />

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
        autoComplete="new-password"
        className={styles.textField}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={isSubmitDisabled || loading}
        className={styles.signupButton}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : t('auth.signUp')}
      </Button>

      <Box className={styles.loginLinkContainer}>
        <Typography className={styles.loginLinkText}>
          {t('auth.alreadyHaveAccount')}{' '}
          <Link
            href="/login"
            className={styles.loginLink}
            onClick={(e) => {
              e.preventDefault();
              router.push('/login');
            }}
          >
            {t('auth.signIn')}
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}

