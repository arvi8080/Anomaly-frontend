import React from 'react';
import { Container, Typography, Box, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container
      maxWidth="sm"
      sx={{
        textAlign: 'center',
        mt: 10,
        py: 5,
        bgcolor: 'background.paper',
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <Box
        sx={{
          fontSize: { xs: '6rem', sm: '8rem' },
          fontWeight: 'bold',
          color: 'primary.main',
          animation: 'bounce 1s ease-in-out',
          mb: 2,
        }}
      >
        404
      </Box>

      <Typography variant="h5" component="h2" gutterBottom>
        Page Not Found
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        The page you are looking for does not exist or has been moved.
      </Typography>

      {/* Buttons */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="center"
      >
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
        >
          Go to Dashboard
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={() => navigate(-1)} // Go back to previous page
        >
          Go Back
        </Button>
      </Stack>

      {/* Bounce animation */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
        `}
      </style>
    </Container>
  );
};

export default NotFound;
