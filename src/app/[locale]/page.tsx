import { getDictionary, Locale } from "@/lib/i18n";
import UsersTable from "@/components/ui/UsersTable";

export default function Page({ params }: { params: { locale: Locale } }) {
  const dict = getDictionary(params.locale);

  return <UsersTable dict={dict} />;
}
