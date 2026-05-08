import { forwardRef, type Ref } from "react";
import {
  Slider as MuiSlider,
  Typography,
  type SliderProps as MuiSliderProps,
} from "@mui/material";

type SliderProps = MuiSliderProps & {
  label?: string;
  unit?: string;
};

const formatNumber = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toString();
};

const Slider = forwardRef(
  (
    { min = 0, max = 100, label, ...sliderProps }: SliderProps,
    ref: Ref<HTMLInputElement>,
  ) => {
    return (
      <>
        {label && <Typography gutterBottom>{label}</Typography>}
        <MuiSlider
          {...sliderProps}
          min={min}
          max={max}
          ref={ref}
          valueLabelDisplay="on"
          valueLabelFormat={(value) =>
            `${sliderProps.unit}${formatNumber(value)}`
          }
        />
      </>
    );
  },
);

export { Slider, type SliderProps };
