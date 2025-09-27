import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const DataCard = ({ title, value, color = 'primary' }) => {
  return (
    <Card sx={{ minWidth: 275, bgcolor: 'background.paper' }}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h5" component="div" color={color}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default DataCard;