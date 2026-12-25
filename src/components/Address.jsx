// saved address, one part per line
export default function Address({ value }) {
  const lines = [`${value.first_name} ${value.last_name}`, value.address_1, value.address_2, value.city, value.state !== value.city && value.state, value.country, value.phone].filter(Boolean);
  return <address>{lines.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</address>;
}
