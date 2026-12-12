import { DOMAIN_CHECKER_URL } from "@/lib/site";

/**
 * Domain search/transfer form. Action and field names (token, domain,
 * transfer) are preserved exactly from the legacy site; each instance gets
 * a unique id (the PHP duplicated id="frmDomainHomepage").
 */
export default function DomainSearch({ id }: { id: string }) {
  return (
    <form method="post" action={DOMAIN_CHECKER_URL} id={id}>
      <input
        type="hidden"
        name="token"
        value="7d291e11928ab0309df5273434b1781f62f8132c"
      />
      <div className="flex text-lg">
        <input
          type="text"
          className="form-control main-input min-w-0 flex-1"
          name="domain"
          placeholder="eg. example.com"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="off"
          inputMode="url"
          required
          aria-label="Domain name"
        />
        <span className="flex shrink-0">
          <input type="submit" name="transfer" className="btn transfer" value="Transfer" />
          <input type="submit" className="btn search" value="Search" />
        </span>
      </div>
    </form>
  );
}
