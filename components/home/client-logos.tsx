import Image from "next/image";
import { clients } from "@/content/clients/clients";
import { SectionHeading } from "./section-heading";

export function ClientLogos() {
  return (
    <section className="px-5 py-11 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Businesses that trusted us">
          Real estate, jewellery, healthcare, insurance, education and pet care.
        </SectionHeading>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex h-[72px] items-center justify-center rounded-xl border border-border bg-white px-4 py-2 sm:h-28 sm:p-4"
            >
              {client.logoPath ? (
                <Image
                  src={client.logoPath}
                  alt={client.name}
                  width={200}
                  height={96}
                  unoptimized
                  className="max-h-full w-auto max-w-full object-contain"
                />
              ) : (
                <span className="font-semibold text-[#0a1130]">{client.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
