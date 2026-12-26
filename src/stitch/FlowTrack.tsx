/** The steps of a request as a small line of stops. A dot travels along it. */
export function FlowTrack({ steps, wait }: { steps: string[]; wait?: string }) {
  return (
    <ol className="flow" style={{ "--wait": wait }}>
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}
