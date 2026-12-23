"use client";

import type { FieldValues } from "react-hook-form";

import type { InputFieldProps } from "@/types";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const InputField = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  disabled,
}: InputFieldProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="form-label leading-7">{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              placeholder={placeholder}
              disabled={disabled}
              className="form-input h-auto w-full border-0 bg-white px-4 py-4 text-lg font-medium text-[#222] placeholder:text-[#999] shadow-none focus-visible:border-transparent focus-visible:ring-0 md:text-lg"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputField;
