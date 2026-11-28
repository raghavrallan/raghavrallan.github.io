import { ClusterInspector } from "@/components/playground/cluster-inspector";
import { PipelineSimulator } from "@/components/playground/pipeline-simulator";
import { RagWorkflow } from "@/components/playground/rag-workflow";
import { TerraformConsole } from "@/components/playground/terraform-console";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function PlaygroundSection() {
  return (
    <section id="playground" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Interactive simulation lab"
          title="More than just code. I build systems."
          body="Live interactive demonstrations illustrating production DevOps, autoscaling, and AI delivery workflows."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <PipelineSimulator />
          <ClusterInspector />
          <TerraformConsole />
          <RagWorkflow />
        </div>
      </Shell>
    </section>
  );
}
