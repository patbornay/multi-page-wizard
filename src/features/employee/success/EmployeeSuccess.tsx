import { Button } from "@mui/material";
import { useNavigate } from "react-router";

const EmployeeSuccess = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };
  return (
    <>
      Success!!
      <Button onClick={handleClick}>Return to home</Button>
    </>
  );
};

export { EmployeeSuccess };
