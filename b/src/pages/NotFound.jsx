import { PageHead, Rich } from '../components.jsx'
import { t } from '../i18n.js'

export default function NotFound() {
  return (
    <PageHead title={t('We can’t find that page')}>
      <Rich text="The address may have changed. Start again from the <a>home page</a> or visit the <a>online museum</a>." links={['/b/', '/b/museum/']} />
    </PageHead>
  )
}
