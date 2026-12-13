"use client";

import { useState } from "react";
import Stack from "@mui/material/Stack";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import type { Dayjs } from "dayjs";

export interface DateRange {
  from: Dayjs | null;
  to: Dayjs | null;
}

export interface DatePickerProps {
  value?: DateRange;
  onChange?: (value: DateRange) => void;
  minDays?: number;
  disablePast?: boolean;
  fromLabel?: string;
  toLabel?: string;
}

const DISPLAY_FORMAT = "DD MMM YYYY";

export default function DatePicker({
  value,
  onChange,
  minDays = 1,
  disablePast = true,
  fromLabel = "From",
  toLabel = "To",
}: DatePickerProps) {
  const [internalRange, setInternalRange] = useState<DateRange>({ from: null, to: null });
  const [isToOpen, setIsToOpen] = useState(false);

  const range = value ?? internalRange;
  const earliestTo = range.from ? range.from.add(minDays, "day") : undefined;

  const update = (next: DateRange) => {
    if (value === undefined) setInternalRange(next);
    onChange?.(next);
  };

  const isValidTo = (from: Dayjs | null, to: Dayjs | null) =>
    Boolean(from && to && !to.isBefore(from.add(minDays, "day"), "day"));

  const handleFromChange = (from: Dayjs | null) => {
    update({ from, to: isValidTo(from, range.to) ? range.to : null });
  };

  const handleFromAccept = (from: Dayjs | null) => {
    if (from && !isValidTo(from, range.to)) setIsToOpen(true);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: "100%" }}>
        <MuiDatePicker
          label={fromLabel}
          value={range.from}
          onChange={handleFromChange}
          onAccept={handleFromAccept}
          disablePast={disablePast}
          format={DISPLAY_FORMAT}
          slotProps={{ textField: { fullWidth: true } }}
        />
        <MuiDatePicker
          label={toLabel}
          value={range.to}
          onChange={(to) => update({ ...range, to })}
          open={isToOpen}
          onOpen={() => setIsToOpen(true)}
          onClose={() => setIsToOpen(false)}
          disabled={!range.from}
          minDate={earliestTo}
          referenceDate={earliestTo}
          disablePast={disablePast}
          format={DISPLAY_FORMAT}
          slotProps={{ textField: { fullWidth: true } }}
        />
      </Stack>
    </LocalizationProvider>
  );
}