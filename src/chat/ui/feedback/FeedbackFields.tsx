import { Box } from '@/src/components/Box';
import { Checkbox } from '@/src/components/Checkbox';
import { MenuItem } from '@/src/components/MenuItem';
import { Radio, RadioGroup } from '@/src/components/Radio';
import { Select } from '@/src/components/Select';
import { Stack } from '@/src/components/Stack';
import { TextField } from '@/src/components/TextField';
import { Typography } from '@/src/components/Typography';
import { fontWeights, text } from '@/src/tokens';
import { useId } from 'react';
import { mode, type AtomsTheme } from '../kit/tokens';
import type { FeedbackAnswer, FeedbackChoiceField, FeedbackTextField } from './types';

interface FieldProps<F> {
  field: F;
  value: FeedbackAnswer | undefined;
  onChange: (value: FeedbackAnswer) => void;
  disabled: boolean;
}

/** The question over a group of radios or checkboxes, set like a text field's label. */
function GroupLabel({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <Typography
      id={id}
      variant="body2"
      component="div"
      sx={(t: AtomsTheme) => ({ mb: 0.5, fontWeight: fontWeights.medium, letterSpacing: '-0.01em', ...mode(t, { color: text.default.b1 }) })}
    >
      {label}
      {required ? (
        <Box
          component="span"
          aria-hidden
          sx={(t: AtomsTheme) => ({ ml: 0.5, fontWeight: fontWeights.regular, ...mode(t, { color: text.error[3] }) })}
        >
          *
        </Box>
      ) : null}
    </Typography>
  );
}

function RadioField({ field, value, onChange, disabled }: FieldProps<FeedbackChoiceField>) {
  const labelId = useId();
  return (
    <Box>
      <GroupLabel id={labelId} label={field.label} required={field.required} />
      <RadioGroup
        aria-labelledby={labelId}
        aria-required={field.required || undefined}
        name={field.id}
        value={typeof value === 'string' ? value : ''}
        onChange={(_, next) => onChange(next)}
      >
        {field.options.map((o) => (
          <Radio key={o.id} value={o.id} label={o.label} disabled={disabled} />
        ))}
      </RadioGroup>
    </Box>
  );
}

function CheckboxesField({ field, value, onChange, disabled }: FieldProps<FeedbackChoiceField>) {
  const labelId = useId();
  const checked = Array.isArray(value) ? value : [];
  return (
    <Box role="group" aria-labelledby={labelId}>
      <GroupLabel id={labelId} label={field.label} required={field.required} />
      <Stack>
        {field.options.map((o) => (
          <Checkbox
            key={o.id}
            label={o.label}
            checked={checked.includes(o.id)}
            disabled={disabled}
            onChange={(_, on) => onChange(on ? [...checked, o.id] : checked.filter((id) => id !== o.id))}
          />
        ))}
      </Stack>
    </Box>
  );
}

function SelectField({ field, value, onChange, disabled }: FieldProps<FeedbackChoiceField>) {
  return (
    <Select
      label={field.label}
      required={field.required}
      value={typeof value === 'string' ? value : ''}
      onChange={(e) => onChange(String(e.target.value))}
      disabled={disabled}
      fullWidth
    >
      {field.options.map((o) => (
        <MenuItem key={o.id} value={o.id}>
          {o.label}
        </MenuItem>
      ))}
    </Select>
  );
}

function TextAnswerField({ field, value, onChange, disabled }: FieldProps<FeedbackTextField>) {
  const multiline = field.multiline !== false;
  return (
    <TextField
      label={field.label}
      required={field.required}
      placeholder={field.placeholder}
      maxLength={field.maxLength}
      value={typeof value === 'string' ? value : ''}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      multiline={multiline}
      minRows={multiline ? 4 : undefined}
      fullWidth
    />
  );
}

/** One question in the feedback dialog. Files have a field of their own, `FeedbackFiles`. */
export function FeedbackFieldView({ field, ...props }: FieldProps<FeedbackChoiceField | FeedbackTextField>) {
  if (field.type === 'text') return <TextAnswerField field={field} {...props} />;
  if (field.type === 'radio') return <RadioField field={field} {...props} />;
  if (field.type === 'checkboxes') return <CheckboxesField field={field} {...props} />;
  return <SelectField field={field} {...props} />;
}
