import React from "react";
import TextField from "components/common/TextField";
import { DesktopTimePicker } from "@mui/x-date-pickers/DesktopTimePicker";

function TimePicker({ error = "", value, onChange, name = "", textFieldProps = {}, ...restProps }) {
  return (
    <DesktopTimePicker
      value={value}
      onChange={onChange}
      {...restProps}
      slots={{ textField: TextField }}
      slotProps={{
        textField: {
          ...textFieldProps,
          helperText: restProps.helperText,
          error: Boolean(error),
          sx: {
            "& .MuiInputBase-root": {
              borderRadius: "8px !important",
            },
          },
        },
      }}
    />
  );
}

export default React.memo(TimePicker);
