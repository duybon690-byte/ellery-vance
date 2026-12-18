import { ContactForm } from "@/components/ContactForm";
import { Wrap } from "@/components/Wrap";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 min-[1001px]:py-[110px]"
    >
      <Wrap className="grid grid-cols-12 gap-6">
        <div className="col-span-12 min-[1001px]:col-span-5">
          <span className="font-mono text-[12px] tracking-[0.04em] text-amber uppercase">
            05 / Contact
          </span>
          <h2
            id="contact-heading"
            className="mt-4 font-light text-[clamp(36px,4vw,58px)]"
          >
            Start with a 30-minute intro call.
          </h2>
          <p className="mt-[18px] text-dim">
            Bring your latest equity statement from your stock plan portal.
            We&apos;ll walk through what you hold, flag anything time-sensitive
            and tell you plainly whether we can help.
          </p>
          <dl className="mt-10 text-[15px]">
            <dt className="mt-[18px] font-mono text-[11.5px] tracking-[0.06em] text-dim uppercase">
              Office
            </dt>
            <dd>
              525 University Avenue, Suite 1100
              <br />
              Palo Alto, CA 94301
            </dd>
            <dt className="mt-[18px] font-mono text-[11.5px] tracking-[0.06em] text-dim uppercase">
              Phone
            </dt>
            <dd>
              <a href="tel:+16504731908" className="underline">
                (650) 473-1908
              </a>
            </dd>
            <dt className="mt-[18px] font-mono text-[11.5px] tracking-[0.06em] text-dim uppercase">
              Minimum
            </dt>
            <dd>$1.5M in investable assets or vested equity</dd>
          </dl>
        </div>
        <div className="col-span-12 min-[1001px]:col-span-6 min-[1001px]:col-start-7">
          <ContactForm />
        </div>
      </Wrap>
    </section>
  );
}
