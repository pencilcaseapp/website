import classNames from 'classnames';
import { APP_URL } from '~/constants/links';
import { Button, type ButtonProps } from '~/ui/button/button';
import { plausibleEvent } from '~/utils/analytics';

export interface GetStartedButtonProps
  extends Omit<ButtonProps<'a'>, 'as' | 'href' | 'children'> {
  /** Where on the page it sits, which the event is counted under. */
  location: string;
}

/** The link to the app, counted as a "Get started" event when clicked. */
export const GetStartedButton: React.FC<GetStartedButtonProps> = ({
  location,
  className,
  ...props
}) => (
  <Button
    as="a"
    href={APP_URL}
    className={classNames(
      className,
      plausibleEvent('Get started', { location }),
    )}
    {...props}
  >
    Get started
  </Button>
);
