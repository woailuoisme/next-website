import type * as React from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type EmptyProps = {
  title: string;
  description: string;
  action?: React.ReactNode;
  label?: string;
};

function Empty({ title, description, action, label }: EmptyProps) {
  return (
    <Card className="border-dashed bg-background/80">
      <CardHeader>
        {label ? (
          <Badge variant="subtle" className="w-fit">
            {label}
          </Badge>
        ) : null}
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {action ? <CardContent className="pt-0">{action}</CardContent> : null}
    </Card>
  );
}

export { Empty };
