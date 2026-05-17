import { Button, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router";

const EmployeeSuccess = () => {
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
      gap={3}
    >
      <style>{`
        @keyframes drawCircle { to { stroke-dashoffset: 0; } }
        @keyframes drawCheck  { to { stroke-dashoffset: 0; } }
        @keyframes popIn {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .success-bg     { transform-origin: 80px 80px; animation: popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.1s both; }
        .success-circle { animation: drawCircle 0.6s ease-out 0.1s forwards; }
        .success-check  { animation: drawCheck  0.4s ease-out 0.7s forwards; }
        .success-text   { animation: fadeUp 0.5s ease-out 1.1s both; }
        .success-btn    { animation: fadeUp 0.5s ease-out 1.3s both; }
      `}</style>

      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle
          className="success-bg"
          cx="80"
          cy="80"
          r="72"
          fill="rgba(29,158,117,0.1)"
        />
        <circle
          className="success-circle"
          cx="80"
          cy="80"
          r="50"
          fill="none"
          stroke="#1D9E75"
          strokeWidth="5"
          strokeDasharray="314"
          strokeDashoffset="314"
        />
        <polyline
          className="success-check"
          points="54,80 72,98 108,62"
          fill="none"
          stroke="#1D9E75"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="120"
          strokeDashoffset="120"
        />
      </svg>

      <Box className="success-text" textAlign="center">
        <Typography variant="h5" fontWeight={500}>
          Submitted successfully
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Your information has been received
        </Typography>
      </Box>

      <Box className="success-btn">
        <Button variant="contained" onClick={() => navigate("/")}>
          Return to home
        </Button>
      </Box>
    </Box>
  );
};

export { EmployeeSuccess };
