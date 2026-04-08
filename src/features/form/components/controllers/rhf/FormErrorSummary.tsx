import { d } from "@/utils/dictionary";
import { formatErrors, type ErrorMessage } from "@/utils/formatErrors";
import { humaniseFieldName } from "@/utils/humaniseFieldName";
import { Alert, AlertTitle, List, ListItem } from "@mui/material";
import { useFormState } from "react-hook-form";

const FormErrorSummary = () => {
  const { errors, isSubmitted } = useFormState();
  if (!isSubmitted || !errors || Object.keys(errors).length === 0) return null;

  // Take errors from RHF and make them readable for the UI
  const formattedErrors = formatErrors(errors);

  // Handle scrolling the errored input into view
  const handleErrorClick = (field: string) => {
    console.log("handleErrorClick", field);
    /**
     * Remove root if an array level error
     * RHF has 'root' for errors concerning array validation errors like minimum
     * number of expected elements
     */
    const cleanField = field.endsWith(".root") ? field.slice(0, -5) : field;
    // Convert bracket notation to dot notation items[0].name -> items.0.name
    const formFieldName = cleanField.replace(/\[(\d+)\]/g, ".$1");

    // Attempt to focus and scroll to the element with the error
    try {
      const elementById = document.getElementById(formFieldName);
      if (elementById) {
        elementById.scrollIntoView({ behavior: "smooth", block: "center" });
        elementById.focus();
        return;
      }
      const elementByName = document.getElementsByName(formFieldName)[0];
      if (elementByName) {
        elementByName.scrollIntoView({ behavior: "smooth", block: "center" });
        elementByName.focus();
      }
      console.warn(`No element found for field: ${formFieldName}`);
    } catch (error) {
      console.error("Error focusing field:", formFieldName, error);
    }
  };

  // Creates a human readable display label from a form field
  const getDisplayLabel = (label: string, field: string) => {
    // removed root if applicable
    if (label.toLocaleLowerCase() === "root") {
      const parentKey = field.split(".root")[0].split(".").pop() || field;
      return d[parentKey as keyof typeof d] || humaniseFieldName(parentKey);
    }
    return label;
  };

  // display grouped errors, needs more docco not analysis
  const groupedErrors = formattedErrors.reduce(
    (acc: Record<string, ErrorMessage[]>, error) => {
      if (error.category) {
        if (!acc[error.category]) {
          acc[error.category] = [];
        }
        acc[error.category].push(error);
      } else {
        if (!acc["general"]) {
          acc["general"] = [];
        }
        acc["general"].push(error);
      }
      return acc;
    },
    {},
  );

  return (
    <Alert
      severity="error"
      sx={{
        mb: 2,
        // & - currnt component (Alert)
        // ' ' - any descendant
        // that has .MuiAlert-message class
        "& .MuiAlert-message": { width: "100%" },
      }}
    >
      <AlertTitle>{d.errorValidationTitle}</AlertTitle>
      <List dense>
        {groupedErrors["general"]?.map(({ label, message, field }, index) => {
          return (
            <ListItem
              key={`general-${index}`}
              sx={{
                px: 0,
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={() => handleErrorClick(field)}
            >
              • {getDisplayLabel(label, field)}: {message}
            </ListItem>
          );
        })}

        {Object.entries(groupedErrors).map(([category, errors]) => {
          if (category === "general") return null;

          return (
            <div key={category}>
              <ListItem sx={{ px: 0, fontWeight: "bold" }}>
                {category}:
              </ListItem>
              {errors.map(({ label, message, field, index }, i) => (
                <ListItem
                  key={`${category}-${index}-${i}`}
                  sx={{
                    px: 2,
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                  }}
                  onClick={() => handleErrorClick(field)}
                >
                  • {index !== undefined ? `#${index + 1} - ` : ""}
                  {getDisplayLabel(label, field)}: {message}
                </ListItem>
              ))}
            </div>
          );
        })}
      </List>
    </Alert>
  );
};

export { FormErrorSummary };
