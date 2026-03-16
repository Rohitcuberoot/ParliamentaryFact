import React from "react";
import TextField from "components/common/TextField";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

function DatePicker({ error = "", value, placeholder, onChange, name = "", textFieldProps = {}, ...restProps }) {
  return (
    <DesktopDatePicker
      format="dd/MM/yyyy"
      value={value}
      onChange={onChange}
      {...restProps}
      slots={{ textField: TextField }}
      slotProps={{
        textField: {
          ...textFieldProps,
          helperText: restProps.helperText,
          error: Boolean(error),
          placeholder,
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

export default React.memo(DatePicker);
