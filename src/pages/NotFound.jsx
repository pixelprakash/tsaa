import { PageHead } from '../components.jsx'

export default function NotFound() {
  return (
    <PageHead title="We can’t find that page">
      The address may have changed. Start again from the <a href="/">home page</a> or browse the <a href="/artists/">artists</a>.
    </PageHead>
  )
}
