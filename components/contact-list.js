export function ContactList({ contacts }) {
  return (
    <ul>
      {contacts.map(({ label, phone, email }) => (
        <li key={email}>{label} — {phone} · <a href={`mailto:${email}`}>{email}</a></li>
      ))}
    </ul>
  );
}
