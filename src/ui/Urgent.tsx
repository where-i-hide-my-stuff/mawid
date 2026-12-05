export function Urgent() {
  return (
    <div className="notice danger" role="note" style={{ marginBlock: 16 }}>
      <b aria-hidden="true">!</b>
      <div><b>Is this an emergency?</b><br />Contact your local emergency services. Do not use this form.</div>
    </div>
  );
}
