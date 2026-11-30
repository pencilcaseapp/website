import { TermsOfUse } from '~/components/terms-of-use/terms-of-use';
import { PageLayout } from '~/components/page-layout/page-layout';
import { pageMeta, pageTitle } from '~/utils/meta';

export const meta = () => pageMeta({
  title: pageTitle('Terms of Use'),
  description:
    'The terms for using pencil case and buying Pro.',
  path: '/terms',
});

export default function TermsOfUsePage() {
  return (
    <PageLayout header="white">
      <TermsOfUse />
    </PageLayout>
  );
}
