import React from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "./shadcn/card";

interface SettingsGroupProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

/** A titled shadcn Card of settings rows, split by hairlines. */
export const SettingsGroup: React.FC<SettingsGroupProps> = ({
  title,
  description,
  children,
}) => (
  <section className="space-y-2.5">
    {title && (
      <CardHeader>
        <CardTitle className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {title}
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
    )}
    <Card className="overflow-visible py-1">
      <div className="divide-y divide-border">{children}</div>
    </Card>
  </section>
);
