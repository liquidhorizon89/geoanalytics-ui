// shadcn/ui (new-york-v4): Field. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), текст і відступи з токенів; помилка позначається значком-ромбом, а не червоним текстом.
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Label } from "./label";
import { Separator } from "./separator";

const FieldSet = React.forwardRef<HTMLFieldSetElement, React.ComponentPropsWithoutRef<"fieldset">>(function FieldSet(
  { className, ...props },
  ref,
) {
  return (
    <fieldset
      ref={ref}
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-4",
        "has-[>[data-slot=checkbox-group]]:gap-2 has-[>[data-slot=radio-group]]:gap-2",
        className,
      )}
      {...props}
    />
  );
});

const FieldLegend = React.forwardRef<
  HTMLLegendElement,
  React.ComponentPropsWithoutRef<"legend"> & { variant?: "legend" | "label" }
>(function FieldLegend({ className, variant = "legend", ...props }, ref) {
  return (
    <legend
      ref={ref}
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-2 text-foreground",
        "data-[variant=legend]:type-subheading",
        "data-[variant=label]:type-label data-[variant=label]:text-fg-secondary",
        className,
      )}
      {...props}
    />
  );
});

const FieldGroup = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function FieldGroup(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-4 data-[slot=checkbox-group]:gap-2 [&>[data-slot=field-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
});

const fieldVariants = cva("group/field flex w-full gap-1", {
  variants: {
    orientation: {
      vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
      horizontal: [
        "flex-row items-center gap-2",
        "[&>[data-slot=field-label]]:flex-auto",
        "has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
      responsive: [
        "flex-col @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-2 [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto",
        "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

/** Поле форми: підпис, контрол, підказка й помилка. data-invalid позначає помилку, data-disabled — вимкнений стан. */
const Field = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> & VariantProps<typeof fieldVariants>
>(function Field({ className, orientation = "vertical", ...props }, ref) {
  return (
    <div
      ref={ref}
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  );
});

const FieldContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function FieldContent(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
});

const FieldLabel = React.forwardRef<React.ElementRef<typeof Label>, React.ComponentPropsWithoutRef<typeof Label>>(
  function FieldLabel({ className, ...props }, ref) {
    return (
      <Label
        ref={ref}
        data-slot="field-label"
        className={cn(
          "group/field-label peer/field-label flex w-fit gap-2 group-data-[disabled=true]/field:text-fg-disabled",
          // Підпис поруч із прапорцем чи перемикачем — звичайний текст, а не дрібний підпис поля.
          "group-data-[orientation=horizontal]/field:type-body-sm group-data-[orientation=horizontal]/field:text-foreground",
          "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-3",
          "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-selected",
          className,
        )}
        {...props}
      />
    );
  },
);

const FieldTitle = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function FieldTitle(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 type-body-sm text-foreground group-data-[disabled=true]/field:text-fg-disabled",
        className,
      )}
      {...props}
    />
  );
});

const FieldDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  function FieldDescription({ className, ...props }, ref) {
    return (
      <p
        ref={ref}
        data-slot="field-description"
        className={cn(
          "type-caption text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance",
          "[&>a]:text-link [&>a]:underline [&>a]:underline-offset-4",
          className,
        )}
        {...props}
      />
    );
  },
);

const FieldSeparator = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function FieldSeparator(
  { children, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="field-separator"
      data-content={!!children}
      className={cn("relative -my-1 h-5 type-caption", className)}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span className="relative mx-auto block w-fit bg-panel px-2 text-muted-foreground" data-slot="field-separator-content">
          {children}
        </span>
      )}
    </div>
  );
});

const FieldError = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> & { errors?: Array<{ message?: string } | undefined> }
>(function FieldError({ className, children, errors, ...props }, ref) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }
    if (!errors?.length) {
      return null;
    }
    const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()];
    if (uniqueErrors.length === 1) {
      return uniqueErrors[0]?.message;
    }
    return (
      <ul className="ml-4 flex list-disc flex-col gap-0.5">
        {uniqueErrors.map((error, index) => error?.message && <li key={index}>{error.message}</li>)}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      ref={ref}
      role="alert"
      data-slot="field-error"
      className={cn("flex items-start gap-1 type-caption text-foreground", className)}
      {...props}
    >
      {/* Помилка — значок-ромб (як статус «Критично») і рамка поля; текст лишається основного кольору. */}
      <svg aria-hidden width="10" height="10" viewBox="0 0 12 12" className="mt-1 shrink-0 text-status-critical">
        <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" fill="currentColor" />
      </svg>
      <div>{content}</div>
    </div>
  );
});

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
};
