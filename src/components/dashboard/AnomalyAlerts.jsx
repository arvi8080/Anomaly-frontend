import React from "react";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Chip,
  Collapse,
  IconButton,
} from "@mui/material";
import { AlertCircle, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

const mockAnomalies = [
  {
    id: 1,
    description: "Unusual large transaction",
    amount: 5000,
    date: "2025-09-04",
    risk: "High",
    merchant: "Amazon",
    location: "Mumbai",
  },
  {
    id: 2,
    description: "Multiple transactions in short time",
    amount: 850,
    date: "2025-09-03",
    risk: "Medium",
    merchant: "Swiggy",
    location: "Delhi",
  },
  {
    id: 3,
    description: "Purchase at new merchant",
    amount: 300,
    date: "2025-09-02",
    risk: "Low",
    merchant: "Flipkart",
    location: "Pune",
  },
];

const riskColor = {
  High: "error",
  Medium: "warning",
  Low: "success",
};

const AnomalyAlerts = () => {
  const [open, setOpen] = React.useState(null);

  return (
    <Card sx={{ minWidth: 300, bgcolor: "background.paper", boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🔍 Recent Anomalies
        </Typography>
        <List>
          {mockAnomalies.length > 0 ? (
            mockAnomalies.map((anomaly) => (
              <ListItem
                key={anomaly.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                  mb: 1,
                  border: "1px solid #ddd",
                  borderRadius: 2,
                  p: 1,
                }}
              >
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-2">
                    {anomaly.risk === "High" ? (
                      <AlertCircle color="red" />
                    ) : anomaly.risk === "Medium" ? (
                      <AlertCircle color="orange" />
                    ) : (
                      <CheckCircle color="green" />
                    )}
                    <Typography variant="body1">
                      {anomaly.description}
                    </Typography>
                  </div>
                  <div className="flex items-center gap-2">
                    <Chip
                      label={anomaly.risk}
                      color={riskColor[anomaly.risk]}
                      size="small"
                    />
                    <IconButton
                      size="small"
                      onClick={() =>
                        setOpen(open === anomaly.id ? null : anomaly.id)
                      }
                    >
                      {open === anomaly.id ? <ChevronUp /> : <ChevronDown />}
                    </IconButton>
                  </div>
                </div>

                <Collapse in={open === anomaly.id} timeout="auto" unmountOnExit>
                  <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                    💰 Amount: ₹{anomaly.amount} | 📅 Date: {anomaly.date}
                    <br />
                    🏪 Merchant: {anomaly.merchant} | 📍 Location:{" "}
                    {anomaly.location}
                  </Typography>
                </Collapse>
              </ListItem>
            ))
          ) : (
            <Typography variant="body2" color="text.secondary">
              ✅ No anomalies detected recently.
            </Typography>
          )}
        </List>
      </CardContent>
    </Card>
  );
};

export default AnomalyAlerts;
