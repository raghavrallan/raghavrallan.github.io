"use client";

import { useState } from "react";
import { ConsoleFrame } from "@/components/playground/console-frame";

const source = `resource "aws_vpc" "production" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
}`;

const plan = `$ terraform init -backend-config="s3"
> State lock acquired. Ready for plan.

+ aws_vpc.production
+ aws_subnet.private_a
+ aws_subnet.private_b

Plan: 3 to add, 0 to change, 0 to destroy.`;

export function TerraformConsole() {
  const [ran, setRan] = useState(false);

  return (
    <article className="bento p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-headline-sm text-ink">Infrastructure as Code (Terraform)</h3>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">AWS // VPC_MODULE</p>
      </div>
      <p className="mt-3 text-ink-soft">
        Parse declarative HCL configuration, calculate diff against current cloud state, and provision AWS resources
        safely.
      </p>
      <div className="mt-4">
        <ConsoleFrame title="terraform" meta={ran ? "+3 To Add, 0 To Change" : "State locked"}>
          <pre className="overflow-x-auto font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap text-ink">
            {ran ? plan : `${source}\n\n$ terraform init -backend-config="s3"\n> State lock acquired. Ready for plan.`}
          </pre>
        </ConsoleFrame>
      </div>
      <button type="button" className="btn btn-accent mt-4" onClick={() => setRan(true)} disabled={ran}>
        {ran ? "Plan complete" : "Execute Terraform Run"}
      </button>
    </article>
  );
}
