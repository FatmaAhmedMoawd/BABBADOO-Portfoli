import { redirect, permanentRedirect } from 'next/navigation';

export default function Page() {
  permanentRedirect('/#individuals');
}
