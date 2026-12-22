/** An email address that breaks after the @ when the line is short, never inside a word. */
export function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@')
  if (at < 1) return <span>{email}</span>
  return (
    <span className="min-w-0 [overflow-wrap:anywhere]">
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </span>
  )
}
