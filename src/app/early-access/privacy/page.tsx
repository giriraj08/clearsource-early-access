import { BrandLogo } from "@/components/early-access/landing";

export const metadata = { title: { absolute: "Privacy notice: ClearSource early access" } };

export default function EarlyAccessPrivacy() {
  const email = process.env.EARLY_ACCESS_CONTACT_EMAIL || null;
  const officer = process.env.EARLY_ACCESS_GRIEVANCE_OFFICER || null;
  const contact = email ? <a href={`mailto:${email}`} className="font-medium text-[#2072F8] underline">{email}</a> : "the contact address on this page";
  return (
    <div className="min-h-screen">
      <header className="border-b border-[#E3E9F4] bg-white pt-[env(safe-area-inset-top)]"><div className="mx-auto flex h-14 max-w-3xl items-center pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:h-16"><a href="/early-access" aria-label="Back to early access"><BrandLogo className="h-7 w-auto" /></a></div></header>
      <main className="mx-auto max-w-3xl pb-[calc(2.5rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-10">
        <h1 className="font-display text-[30px] font-extrabold tracking-tight text-[#001038]">Privacy notice: early access</h1>
        <p className="mt-2 text-[14px] text-[#4A5A78]">This notice explains how ClearSource uses the details you give on the early-access page, in line with India&rsquo;s Digital Personal Data Protection Act, 2023.</p>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink [&_h2]:font-display [&_h2]:text-[18px] [&_h2]:font-bold [&_h2]:text-[#001038] [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          <section>
            <h2>What we collect</h2>
            <ul>
              <li>Your name, mobile number, e-mail and city, and whether you are a buyer, supplier or vendor.</li>
              <li>Which link or advert brought you here (for example a campaign name), and a scrambled, one-way code made from your internet address to stop spam. We never store the address itself.</li>
            </ul>
          </section>
          <section>
            <h2>Why we use it</h2>
            <p>Only to contact you about early access, set up your ClearSource account, and understand which cities and categories to open first. We use it because you gave consent on the form.</p>
          </section>
          <section>
            <h2>Who can see it</h2>
            <p>Only authorised ClearSource administrators. We never sell your details or share them with other businesses. They are stored with our hosting provider (Supabase), which processes them for us.</p>
          </section>
          <section>
            <h2>How long we keep it</h2>
            <p>12 months after you last submitted the form, after which it is deleted automatically, unless you create a ClearSource account (that account has its own privacy terms).</p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>You can ask to see, correct or delete your details, or withdraw your consent, at any time. Withdrawing consent stops future contact; it doesn&rsquo;t affect contact already made. Write to {contact}.</p>
          </section>
          <section>
            <h2>Grievance officer</h2>
            <p>{officer ? <>{officer}, </> : null}reachable at {contact}. We aim to respond within 7 days. If you&rsquo;re not satisfied, you may complain to the Data Protection Board of India.</p>
          </section>
        </div>
        <a href="/early-access" className="mt-10 inline-flex h-11 items-center rounded-xl bg-[#2072F8] px-5 text-[15px] font-bold text-white hover:bg-[#1A5FD6]">Back to early access</a>
      </main>
    </div>
  );
}
