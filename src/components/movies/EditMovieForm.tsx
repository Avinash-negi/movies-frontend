'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  CircularProgress,
} from '@mui/material';
import { CloudDownload } from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import { MovieFormData } from '@/types/movie';
import { moviesService } from '@/services';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/i18n/I18nProvider';
import DatePickerProvider from '@/components/common/DatePickerProvider';
import Notification from '@/components/common/Notification';
import styles from './MovieForm.module.css';

interface EditMovieFormProps {
  movieId: string;
}

export default function EditMovieForm({ movieId }: EditMovieFormProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { t } = useI18n();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState<MovieFormData>({
    title: '',
    publishingYear: new Date().getFullYear(),
    poster: undefined,
  });
  const [publishingYearDate, setPublishingYearDate] = useState<Dayjs | null>(
    dayjs().year(new Date().getFullYear())
  );
  const [errors, setErrors] = useState<{ title?: string; publishingYear?: string; poster?: string; general?: string }>({});
  const [posterPreview, setPosterPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const fetchMovie = async () => {
      try {
        setLoading(true);
        const movie = await moviesService.getMovie(movieId);
        setFormData({
          title: movie.title,
          publishingYear: movie.publishingYear,
          poster: undefined,
        });
        
        setPublishingYearDate(dayjs().year(movie.publishingYear));
        
        if (movie.poster) {
          const backendBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api').replace('/api', '');
          const posterUrl = movie.poster.startsWith('http') 
            ? movie.poster 
            : `${backendBaseUrl}${movie.poster}`;
          setPosterPreview(posterUrl);
        }
      } catch (error: any) {
        console.error('Error fetching movie:', error);
        setErrors({ general: error.message || t('movies.failedToLoad') });
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId, isAuthenticated, router]);

  const handleInputChange = (field: keyof MovieFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setFormData({ ...formData, [field]: value });
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleYearChange = (newValue: Dayjs | null) => {
    setPublishingYearDate(newValue);
    if (newValue) {
      const year = newValue.year();
      setFormData({ ...formData, publishingYear: year });
      if (errors.publishingYear) {
        setErrors({ ...errors, publishingYear: undefined });
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const maxSize = 10 * 1024 * 1024;
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    
    if (errors.poster) {
      setErrors({ ...errors, poster: undefined });
    }

    if (!allowedTypes.includes(file.type)) {
      setErrors({ ...errors, poster: t('validation.invalidImageType') });
      e.target.value = '';
      return;
    }

    if (file.size > maxSize) {
      setErrors({ ...errors, poster: t('validation.fileTooLarge') });
      e.target.value = '';
      return;
    }

    setFormData({ ...formData, poster: file });
    const reader = new FileReader();
    reader.onloadend = () => {
      setPosterPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { title?: string; publishingYear?: string } = {};
    if (!formData.title.trim()) {
      newErrors.title = t('validation.titleRequired');
    }
    if (!formData.publishingYear || formData.publishingYear < 1900 || formData.publishingYear > 2035) {
      newErrors.publishingYear = t('validation.yearInvalid');
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setSubmitting(true);
      setErrors({});
      await moviesService.updateMovie(movieId, formData);
      setNotification({
        open: true,
        message: t('movies.movieUpdated'),
        severity: 'success',
      });
      setTimeout(() => {
        router.push('/movies');
      }, 1000);
    } catch (error: any) {
      const errorMessage = error.message || t('movies.failedToUpdate');
      setErrors({ general: errorMessage });
      setNotification({
        open: true,
        message: errorMessage,
        severity: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push('/movies');
  };

  if (loading) {
    return (
      <Box className={styles.loadingContainer}>
        <CircularProgress sx={{ color: 'var(--color-white)' }} />
      </Box>
    );
  }

  return (
    <DatePickerProvider>
      <Container maxWidth="lg" className={styles.container}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        className={styles.form}
      >
        <Box className={styles.contentSection}>
          <Typography
            variant="h4"
            component="h1"
            className={styles.title}
          >
            {t('movies.editMovie')}
          </Typography>

          {errors.general && (
            <Typography className={styles.errorMessage}>
              {errors.general}
            </Typography>
          )}

          <Box className={styles.formLayout}>
            <Box className={styles.imageContainer}>
              <Box className={styles.dropZone}>
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                  onChange={handleFileChange}
                  className={styles.fileInput}
                />
                {errors.poster && (
                  <Typography className={styles.errorMessage}>
                    {errors.poster}
                  </Typography>
                )}
                {posterPreview ? (
                  <img
                    src={posterPreview}
                    alt="Poster preview"
                    className={styles.previewImage}
                  />
                ) : (
                  <Box className={styles.uploadIconContainer}>
                    <CloudDownload className={styles.uploadIcon} />
                    <Typography variant="body1" className={styles.uploadText}>
                      {t('movies.dropImageHere')}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>

            <Box className={styles.formFields}>
              <TextField
                fullWidth
                label={t('movies.title')}
                value={formData.title}
                onChange={handleInputChange('title')}
                error={!!errors.title}
                helperText={errors.title}
                required
                placeholder={t('movies.title')}
                className={styles.textField}
              />

              <DatePicker
                label={t('movies.publishingYear')}
                views={['year']}
                value={mounted ? publishingYearDate : null}
                onChange={handleYearChange}
                minDate={dayjs().year(1900)}
                maxDate={dayjs().year(2035)}
                slotProps={{
                  textField: {
                    error: !!errors.publishingYear,
                    helperText: errors.publishingYear,
                    required: true,
                    className: `${styles.textField} ${styles.publishingYearField}`,
                  },
                }}
              />

              <Box className={styles.actionsContainer}>
                <Button
                  type="button"
                  onClick={handleCancel}
                  variant="outlined"
                  className={styles.cancelButton}
                >
                  {t('common.cancel')}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={submitting}
                  className={styles.submitButton}
                >
                  {submitting ? <CircularProgress size={20} color="inherit" /> : t('common.update')}
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className={styles.waveContainer}>
          <Box className={styles.waveBottom} />
          <Box className={styles.waveTop} />
        </Box>
      </Box>
    </Container>
    <Notification
      open={notification.open}
      message={notification.message}
      severity={notification.severity}
      onClose={() => setNotification({ ...notification, open: false })}
    />
    </DatePickerProvider>
  );
}
