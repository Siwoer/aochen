import ContactItem from "./ContactItem";
import { contactActions } from "@/data/contactActions";

export default function ContactActions() {
  return (
    <section
      className="
      bg-[#f5f5f5]
      py-16
    ">
      <div
        className="
        mx-auto
        grid
        max-w-7xl
        grid-cols-4
      ">
        {contactActions.map((item, index) => (
          <ContactItem key={item.id} {...item} isLast={index === contactActions.length - 1} />
        ))}
      </div>
    </section>
  );
}
