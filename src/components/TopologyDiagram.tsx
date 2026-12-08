import type { Lab } from "@/content/labs";

type Topology = NonNullable<Lab["topology"]>;

function Connector() {
  return <div className="mx-auto h-6 w-px bg-line-strong" aria-hidden="true" />;
}

/** Homelab topology drawn in HTML so it reflows on phones. No IPs or hostnames, by design. */
export function TopologyDiagram({ topology }: { topology: Topology }) {
  const label = `Topology: ${topology.client} connects over ${topology.tunnel} to a ${topology.host.name} host running ${topology.vms
    .map((vm) => vm.name)
    .join(", ")}.`;

  return (
    <figure
      aria-label={label}
      className="self-center rounded-2xl border border-line bg-[#0e1014] p-5 font-mono text-[13px] sm:p-7"
    >
      <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs whitespace-nowrap text-faint">
        <span>homelab / topology</span>
        <span>identifiers redacted</span>
      </figcaption>

      <div className="mx-auto w-full max-w-56 rounded-xl border border-line-strong bg-background px-4 py-3 text-center">
        {topology.client}
      </div>
      <Connector />
      <div className="mx-auto w-fit rounded-full border border-dashed border-accent/60 px-4 py-2 text-xs text-accent">
        {topology.tunnel}
      </div>
      <Connector />

      <div className="rounded-xl border border-line-strong bg-background p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-medium text-foreground">{topology.host.name}</span>
          <span className="text-xs text-faint">{topology.host.hardware}</span>
        </div>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {topology.vms.map((vm) => (
            <li key={vm.name} className="rounded-lg border border-line bg-[#0e1014] px-3 py-2.5">
              <div>{vm.name}</div>
              <div className="mt-1 text-xs text-faint">{vm.access}</div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
