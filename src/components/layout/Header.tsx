'use client';

import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const router = useRouter();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" className={styles.title}>
          Movie Database
        </Typography>
        <Box className={styles.buttonContainer}>
          <Button color="inherit" onClick={() => router.push('/movies')}>
            Movies
          </Button>
          <Button color="inherit" onClick={() => router.push('/login')}>
            Login
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

