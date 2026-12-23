import { useState, type ComponentProps } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

const example = 'Enter an email address, such as name@example.com.';

/** There is no backend: a valid address only shows a local message. */
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  // The browser only submits a valid address. Field reports the other cases.
  const onSubmit: SubmitHandler = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setDone(true);
  };

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <div className="flex">
          <Input
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="name@example.com"
            onInput={() => setDone(false)}
          />
          <Button type="submit" variant="ink">
            Subscribe
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-3 min-h-6">
          <FieldError>{example}</FieldError>
          <output className="block font-medium">
            {done && 'Thank you. This is a demo site, so your address was not sent or stored.'}
          </output>
        </div>
      </Field>
    </form>
  );
}
