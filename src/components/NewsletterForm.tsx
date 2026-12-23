import { useState, type ComponentProps } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Status = 'idle' | 'invalid' | 'done';
type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

const message: Record<Exclude<Status, 'idle'>, string> = {
  invalid: 'Enter an email address, such as name@example.com.',
  done: 'Thank you. This is a demo site, so your address was not sent or stored.',
};

/** There is no backend: a valid address only shows a local message. */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit: SubmitHandler = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = form.checkValidity();
    setStatus(valid ? 'done' : 'invalid');
    if (valid) form.reset();
    else form.querySelector('input')?.focus();
  };

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-xl">
      <label htmlFor="newsletter-email" className="mb-2 block font-semibold">
        Email
      </label>
      <div className="flex">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="name@example.com"
          aria-invalid={status === 'invalid'}
          aria-describedby="newsletter-status"
          onInput={() => setStatus('idle')}
        />
        <Button type="submit" variant="ink">
          Subscribe
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
      <p id="newsletter-status" role="status" className="mt-3 min-h-6 font-medium">
        {status !== 'idle' && message[status]}
      </p>
    </form>
  );
}
